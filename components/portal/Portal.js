'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { collection, doc, getDoc, limit, onSnapshot, orderBy, query } from 'firebase/firestore'
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { db, auth } from '@/lib/firebase'
import { SITE, wa } from '@/lib/site'
import { PASS_PATH, clock, tierOf } from '@/lib/pass'
import { rupees } from '@/lib/fees'
import { PassCard } from '@/components/pass/VisionPass'
import { watchDoor } from '@/components/pass/door'
import Icon from '@/components/Icon'
import './portal.css'

/* ─── /portal — for parents and students ───
   The same logins as the student app (users/{uid}: role parent | student,
   studentId). Everything here is read with the visitor's own login, so
   firestore.rules decide what they see: their own child's record, today's
   door (live: the desk's scan lands here the same second), the last 30
   days, the Vision Pass, fees and the teacher's note. */

const day = (ts) => {
  const d = ts?.toDate?.() || (ts ? new Date(ts) : null)
  return d ? d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }) : ''
}
const t12 = (iso, hhmm) => (iso ? clock(iso) : hhmm || '—')

function SignIn() {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const go = async (e) => {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    try {
      await signInWithEmailAndPassword(auth, email.trim(), pw)
    } catch (err) {
      setMsg({ 'auth/invalid-credential': 'That email and password do not match.', 'auth/too-many-requests': 'Too many tries. Wait a minute.', 'auth/network-request-failed': 'No internet.' }[err.code] || 'Could not sign in.')
    }
    setBusy(false)
  }
  const reset = async () => {
    if (!email.trim()) return setMsg('Type your email above, then tap “Forgot password”.')
    try { await sendPasswordResetEmail(auth, email.trim()); setMsg('A reset link is on its way to your email.') } catch { setMsg('Could not send the reset email. Check the address.') }
  }
  return (
    <form className="pt-signin" onSubmit={go}>
      <img src="/images/pola/pola-ink-gold.webp" alt="" width="614" height="640" className="pt-pola" />
      <p className="vp-kicker">Parents &amp; students</p>
      <h1 className="vp-h1">Your child, <em>live.</em></h1>
      <p className="vp-body">Sign in with the same email and password as the Vision Success app. See the minute your child walks in and out, the last month of classes, fees and the Vision Pass.</p>
      <label className="pt-field"><span>Email</span><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label className="pt-field"><span>Password</span><input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
      {msg && <p className="pt-msg" role="alert">{msg}</p>}
      <button className="vp-btn vp-btn--gold vp-btn--wide" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      <button type="button" className="vp-link-btn" onClick={reset}>Forgot password</button>
      <p className="vp-fine">No login yet? <a href={wa(`Namaste ${SITE.contactName}! Please create a parent login for my child at Vision Success. Student name: ___`)} target="_blank" rel="noopener noreferrer">Ask the institute on WhatsApp</a>.</p>
    </form>
  )
}

function Door({ door, first }) {
  if (door === undefined) return <div className="pt-door pt-door--wait"><span /> Checking the door…</div>
  if (!door?.inTime) return <div className="pt-door pt-door--out"><span /> {first} has not come in yet today</div>
  if (door.outTime) return <div className="pt-door pt-door--left"><span /> {first} came in at {t12(door.inAt, door.inTime)} and left at {t12(door.outAt, door.outTime)}</div>
  return <div className="pt-door pt-door--in"><span /> {first} is at Vision Success · in since {t12(door.inAt, door.inTime)}</div>
}

function Home({ user, me }) {
  const sid = me.studentId
  const [s, setS] = useState(null)
  const [door, setDoor] = useState(undefined)
  const [days, setDays] = useState(null)
  const [pass, setPass] = useState(null)
  useEffect(() => {
    const u1 = onSnapshot(doc(db, 'students', sid), (d) => setS(d.exists() ? d.data() : false), () => setS(false))
    const u2 = watchDoor(sid, setDoor)
    const u3 = onSnapshot(query(collection(db, 'students', sid, 'attendance'), orderBy('date', 'desc'), limit(30)),
      (q) => setDays(q.docs.map((d) => d.data())), () => setDays([]))
    return () => { u1(); u2(); u3() }
  }, [sid])
  useEffect(() => {
    if (!s?.passCode) return
    return onSnapshot(doc(db, 'passes', s.passCode), (d) => setPass(d.exists() ? d.data() : null), () => setPass(null))
  }, [s?.passCode])
  if (s === null) return <div className="pt-wrap"><p className="vp-body">Loading…</p></div>
  if (s === false) return <div className="pt-wrap"><p className="vp-body">This login is not linked to a student record yet. Please ask the institute.</p></div>
  const parent = me.role === 'parent'
  const first = String(s.name || '').split(' ')[0]
  const present = (days || []).filter((d) => d.present !== false && d.inTime).length
  const due = s.nextDueDate?.toDate?.()
  return (
    <div className="pt-wrap">
      <header className="pt-head">
        <div>
          <p className="vp-kicker">{parent ? 'Parents’ portal' : 'Student portal'} · {SITE.shortName}, Una</p>
          <h1 className="vp-h1">{parent ? <>{first}, <em>today.</em></> : <>Hi {first}. <em>Here is your month.</em></>}</h1>
          <p className="pt-sub">{[s.batch || s.classGroup, s.board, s.rollNo && `Roll ${s.rollNo}`].filter(Boolean).join(' · ')}</p>
        </div>
        <button type="button" className="vp-link-btn" onClick={() => signOut(auth)}>Sign out</button>
      </header>

      <Door door={door} first={parent ? first : 'You'} />

      <div className="pt-grid">
        <section className="pt-card" aria-labelledby="pt-month">
          <p className="vp-kicker">The last 30 days</p>
          <h2 id="pt-month" className="vp-h2">{present} {present === 1 ? 'class' : 'classes'} attended</h2>
          <ol className="pt-days">
            {(days || []).map((d, i) => (
              <li key={i} className={d.present === false || !d.inTime ? 'is-absent' : ''}>
                <b>{day(d.date)}</b>
                <span>{d.present === false || !d.inTime ? 'Absent' : `In ${t12(d.inAt, d.inTime)} · Out ${d.outTime ? t12(d.outAt, d.outTime) : '—'}`}</span>
                {d.topic && <small>{d.topic}</small>}
              </li>
            ))}
            {days && days.length === 0 && <li><span>No classes recorded yet.</span></li>}
          </ol>
        </section>

        <div className="pt-side">
          {pass && (
            <section className="pt-card" aria-label="Vision Pass">
              <p className="vp-kicker">Vision Pass</p>
              <PassCard p={pass} compact />
              <p className="pt-sub">{tierOf(pass.points).tier.name} · {pass.points || 0} Vision Points{pass.est ? ` · estimated board score ${pass.est}%` : ''}</p>
              <Link href={`${PASS_PATH}/${pass.code}`} className="vp-btn vp-btn--wide">Open the pass · print or add to wallet</Link>
            </section>
          )}
          {(s.feeTotal || s.feePaid) ? (
            <section className="pt-card" aria-labelledby="pt-fees">
              <p className="vp-kicker">Fees</p>
              <h2 id="pt-fees" className="vp-h2">{rupees(s.feePaid || 0)} <em>of {rupees(s.feeTotal || 0)}</em></h2>
              <div className="pt-bar" aria-hidden><i style={{ width: `${Math.min(100, Math.round(((s.feePaid || 0) / (s.feeTotal || 1)) * 100))}%` }} /></div>
              {due && <p className="pt-sub">Next due {due.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</p>}
            </section>
          ) : null}
          {s.teacherNote && (
            <section className="pt-card" aria-labelledby="pt-note">
              <p className="vp-kicker">From the teacher</p>
              <p id="pt-note" className="pt-note">“{s.teacherNote}”</p>
            </section>
          )}
          <a className="vp-btn vp-btn--wide" href={wa(`Namaste ${SITE.contactName}! I am ${parent ? `${first}'s parent` : first}. `)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={17} /> Message the institute
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Portal() {
  const [user, setUser] = useState(undefined)
  const [me, setMe] = useState(null)
  useEffect(() => onAuthStateChanged(auth, async (u) => {
    setUser(u || null)
    if (!u) return setMe(null)
    try { const d = await getDoc(doc(db, 'users', u.uid)); setMe(d.exists() ? d.data() : { role: '' }) } catch { setMe({ role: '' }) }
  }), [])
  return (
    <main className="vp pt">
      {user === undefined ? <div className="pt-wrap" /> : !user ? <SignIn /> : !me ? <div className="pt-wrap"><p className="vp-body">Loading…</p></div>
        : me.role === 'admin' ? (
          <div className="pt-wrap">
            <h1 className="vp-h1">Staff login</h1>
            <p className="vp-body">This is a staff account. The door scanner, the tickets and every student are in the admin panel.</p>
            <Link href="/admin" className="vp-btn vp-btn--gold">Open the admin panel</Link>
            <button type="button" className="vp-link-btn" onClick={() => signOut(auth)}>Sign out</button>
          </div>
        ) : !me.studentId ? (
          <div className="pt-wrap">
            <p className="vp-body">This login is not linked to a student yet. Please ask the institute to link it.</p>
            <button type="button" className="vp-link-btn" onClick={() => signOut(auth)}>Sign out</button>
          </div>
        ) : <Home user={user} me={me} />}
    </main>
  )
}
