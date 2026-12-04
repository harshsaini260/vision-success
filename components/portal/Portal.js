'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { collection, doc, getDoc, limit, onSnapshot, orderBy, query } from 'firebase/firestore'
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { db, auth } from '@/lib/firebase'
import { SITE, wa } from '@/lib/site'
import { PASS_PATH, clock, doorDuration, moodMeta, tierOf } from '@/lib/pass'
import { rupees } from '@/lib/fees'
import { calcTrialStats, sortTrialsDesc } from '@/lib/trials'
import { PassCard } from '@/components/pass/VisionPass'
import { watchDoor } from '@/components/pass/door'
import Icon from '@/components/Icon'
import './portal.css'

/* ─── /portal — Student & Parent Command Center ───
   Real-time door timings, today's teacher checkout remark, mock test results
   & score progression chart, chapter mastery, 30-day attendance log, Student +
   Parent Apple/Google Wallet passes, fees & WhatsApp. */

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
      <h1 className="vp-h1">Every arrival, comment &amp; test, <em>live.</em></h1>
      <p className="vp-body">Sign in with your Vision Success app login to see check-in/out timings, daily teacher comments, mock test results, fees, and your Apple/Google Wallet passes.</p>
      <label className="pt-field"><span>Email</span><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label className="pt-field"><span>Password</span><input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
      {msg && <p className="pt-msg" role="alert">{msg}</p>}
      <button className="vp-btn vp-btn--gold vp-btn--wide" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      <button type="button" className="vp-link-btn" onClick={reset}>Forgot password</button>
      <p className="vp-fine">No login yet? <a href={wa(`Namaste ${SITE.contactName}! Please create a parent/student portal login for Vision Success. Student name: ___`)} target="_blank" rel="noopener noreferrer">Ask the institute on WhatsApp</a>.</p>
    </form>
  )
}

function Door({ door, first, parent }) {
  const dur = door?.outTime ? doorDuration(door.inAt, door.outAt, door.inTime, door.outTime) : ''
  const mood = door?.mood ? moodMeta(door.mood) : null

  return (
    <div className="pt-door-wrap">
      {door === undefined ? (
        <div className="pt-door pt-door--wait"><span className="pt-dot" /> Checking today&apos;s gate record…</div>
      ) : !door?.inTime ? (
        <div className="pt-door pt-door--out"><span className="pt-dot" /> {first} {parent ? 'has' : 'have'} not checked in yet today</div>
      ) : door.outTime ? (
        <div className="pt-door pt-door--left">
          <span className="pt-dot" />
          <span>{first} came in at {t12(door.inAt, door.inTime)} and left at {t12(door.outAt, door.outTime)}</span>
          {dur && <span className="pt-door-pill">{dur} in class</span>}
        </div>
      ) : (
        <div className="pt-door pt-door--in">
          <span className="pt-dot" />
          <span>{first} {parent ? 'is' : 'are'} at Vision Success · in since {t12(door.inAt, door.inTime)}</span>
        </div>
      )}

      {door && (door.note || door.topic || door.mood) && (
        <div className="pt-today-remark">
          <div className="pt-today-remark-head">
            <span>Today&apos;s Desk Comment</span>
            {door.mood && <span className="pt-chip">{mood ? `${mood.emoji} ${mood.label}` : door.mood}</span>}
            {door.topic && <span className="pt-chip pt-chip--topic">Topic: {door.topic}</span>}
          </div>
          {door.note && <p>“{door.note}”</p>}
        </div>
      )}
    </div>
  )
}

function ScoreSparkline({ trials }) {
  const ordered = [...trials].filter((t) => t.percent !== null).reverse()
  if (ordered.length < 2) return null
  const W = 400, H = 90, PAD = 10
  const pts = ordered.map((t, i) => {
    const x = PAD + (i / (ordered.length - 1)) * (W - PAD * 2)
    const y = PAD + (1 - t.percent / 100) * (H - PAD * 2)
    return { x, y, pct: t.percent }
  })
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const area = `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${H} L ${pts[0].x.toFixed(1)} ${H} Z`
  return (
    <div className="pt-chart" aria-label="Mock test score progression chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="pt-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent, #E5C158)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--accent, #E5C158)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#pt-area)" />
        <path d={line} fill="none" stroke="var(--accent-light, #FAE6A2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" fill="var(--ink)" stroke="var(--accent-light, #FAE6A2)" strokeWidth="2" />
        ))}
      </svg>
      <div className="pt-chart-foot">
        <span>Oldest mock ({pts[0].pct}%)</span>
        <span>Score progression ({ordered.length} tests)</span>
        <span>Latest ({pts[pts.length - 1].pct}%)</span>
      </div>
    </div>
  )
}

function Home({ me }) {
  const sid = me.studentId
  const [s, setS] = useState(null)
  const [door, setDoor] = useState(undefined)
  const [days, setDays] = useState(null)
  const [trials, setTrials] = useState(null)
  const [studentPass, setStudentPass] = useState(null)
  const [parentPassDoc, setParentPassDoc] = useState(null)

  useEffect(() => {
    const u1 = onSnapshot(doc(db, 'students', sid), (d) => setS(d.exists() ? d.data() : false), () => setS(false))
    const u2 = watchDoor(sid, setDoor)
    const u3 = onSnapshot(query(collection(db, 'students', sid, 'attendance'), orderBy('date', 'desc'), limit(30)),
      (q) => setDays(q.docs.map((d) => d.data())), () => setDays([]))
    const u4 = onSnapshot(collection(db, 'students', sid, 'trials'),
      (q) => setTrials(sortTrialsDesc(q.docs)), () => setTrials([]))
    return () => { u1(); u2(); u3(); u4() }
  }, [sid])

  useEffect(() => {
    if (!s?.passCode) return
    return onSnapshot(doc(db, 'passes', s.passCode), (d) => setStudentPass(d.exists() ? d.data() : null), () => setStudentPass(null))
  }, [s?.passCode])

  const resolvedParentCode = s?.parentPassCode || studentPass?.parentCode
  useEffect(() => {
    if (!resolvedParentCode) return
    return onSnapshot(doc(db, 'passes', resolvedParentCode), (d) => setParentPassDoc(d.exists() ? d.data() : null), () => setParentPassDoc(null))
  }, [resolvedParentCode])

  if (s === null) return <div className="pt-wrap"><p className="vp-body">Loading your dashboard…</p></div>
  if (s === false) return <div className="pt-wrap"><p className="vp-body">This login is not linked to a student record yet. Please ask the institute.</p></div>

  const parent = me.role === 'parent'
  const first = String(s.name || '').split(' ')[0]
  const present = (days || []).filter((d) => d.present !== false && d.inTime).length
  const due = s.nextDueDate?.toDate?.()
  const stats = calcTrialStats(trials || [])
  const estScore = studentPass?.est || stats.latest || (s.lastExamPercent != null ? Math.round(s.lastExamPercent) : null)
  const activeCard = parent ? (parentPassDoc || studentPass) : (studentPass || parentPassDoc)
  const chapters = s.chapterScores && typeof s.chapterScores === 'object' ? Object.entries(s.chapterScores).slice(0, 6) : []

  return (
    <div className="pt-wrap">
      <header className="pt-head">
        <div>
          <p className="vp-kicker">{parent ? 'Parents’ portal' : 'Student portal'} · {SITE.shortName}, Una</p>
          <h1 className="vp-h1">{parent ? <>{first}, <em>live &amp; complete.</em></> : <>Hi {first}. <em>Your performance &amp; record.</em></>}</h1>
          <p className="pt-sub">{[s.batch || s.classGroup, s.board, s.rollNo && `Roll ${s.rollNo}`].filter(Boolean).join(' · ')}</p>
        </div>
        <button type="button" className="vp-link-btn" onClick={() => signOut(auth)}>Sign out</button>
      </header>

      <Door door={door} first={parent ? first : 'You'} parent={parent} />

      {/* Summary KPI Strip */}
      <section className="pt-kpis" aria-label="Performance overview">
        <div className="pt-kpi">
          <b>{estScore != null ? `${estScore}%` : '—'}</b>
          <span>Latest / Est. Score</span>
          <small>{studentPass?.target ? `Target: ${studentPass.target}%` : 'Updated with mocks'}</small>
        </div>
        <div className="pt-kpi">
          <b>{stats.avg != null ? `${stats.avg}%` : '—'}</b>
          <span>Mock Average</span>
          <small>{stats.best != null ? `Personal best: ${stats.best}%` : 'No mocks yet'}</small>
        </div>
        <div className="pt-kpi">
          <b>{present}</b>
          <span>Classes (30d)</span>
          <small>{s.streak ? `${s.streak}-day app streak` : 'Gate-verified'}</small>
        </div>
        <div className="pt-kpi">
          <b>{studentPass?.points ?? s.xp ?? 0}</b>
          <span>Vision Points</span>
          <small>{studentPass ? tierOf(studentPass.points).tier.name : (s.examTier || 'Member')}</small>
        </div>
      </section>

      <div className="pt-grid">
        <div className="pt-main-col">
          {/* Mock Test Results & Score Trend */}
          <section className="pt-card" aria-labelledby="pt-mocks">
            <p className="vp-kicker">Assessments &amp; Mocks</p>
            <h2 id="pt-mocks" className="vp-h2">
              {trials?.length ? <>{trials.length} mock {trials.length === 1 ? 'test' : 'tests'} evaluated</> : <>Mock test <em>results</em></>}
            </h2>

            {trials && trials.length >= 2 && <ScoreSparkline trials={trials} />}

            {trials && trials.length > 0 ? (
              <ul className="pt-tests">
                {trials.map((t) => {
                  const tone = t.percent === null ? 'is-mid' : t.percent >= 80 ? 'is-high' : t.percent >= 55 ? 'is-mid' : 'is-low'
                  return (
                    <li key={t.id} className="pt-test">
                      <div className="pt-test-info">
                        <b>{t.title}</b>
                        <div className="pt-test-meta">
                          {t.subject && <span className="pt-chip pt-chip--topic">{t.subject}</span>}
                          {t.dateLabel && <span>{t.dateLabel}</span>}
                          {t.rank && <span className="pt-chip">Rank {t.rank}</span>}
                        </div>
                        {t.remarks && <p className="pt-test-remark">“{t.remarks}”</p>}
                      </div>
                      <div className={`pt-pct ${tone}`}>
                        <b>{t.percent !== null ? `${t.percent}%` : `${t.score}`}</b>
                        {t.score !== null && <small>{t.score} / {t.maxScore}</small>}
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="vp-body">Your evaluated mock test marks, batch rank, percentage trend, and teacher feedback will appear here after your next test.</p>
            )}
          </section>

          {/* App Chapter Mastery (when populated by student app) */}
          {chapters.length > 0 && (
            <section className="pt-card" aria-labelledby="pt-chapters">
              <p className="vp-kicker">App Progress</p>
              <h2 id="pt-chapters" className="vp-h2">Chapter mastery</h2>
              <ul className="pt-chapters">
                {chapters.map(([name, val]) => {
                  const score = typeof val === 'object' ? (val.percent ?? val.score ?? 0) : Number(val) || 0
                  return (
                    <li key={name}>
                      <div className="pt-ch-row"><span>{name}</span><b>{Math.round(score)}%</b></div>
                      <div className="pt-bar" aria-hidden><i style={{ width: `${Math.min(100, Math.round(score))}%` }} /></div>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {/* 30-Day Attendance & Daily Checkout Comments */}
          <section className="pt-card" aria-labelledby="pt-month">
            <p className="vp-kicker">In &amp; Out Log + Teacher Comments</p>
            <h2 id="pt-month" className="vp-h2">{present} {present === 1 ? 'class' : 'classes'} in the last 30 days</h2>
            <ol className="pt-days">
              {(days || []).map((d, i) => {
                const absent = d.present === false || !d.inTime
                const dur = d.outTime ? doorDuration(d.inAt, d.outAt, d.inTime, d.outTime) : ''
                const m = d.mood ? moodMeta(d.mood) : null
                return (
                  <li key={i} className={absent ? 'is-absent' : ''}>
                    <div className="pt-day-top">
                      <b>{day(d.date)}</b>
                      <span className="pt-day-time">
                        {absent ? 'Absent' : `In ${t12(d.inAt, d.inTime)} · Out ${d.outTime ? t12(d.outAt, d.outTime) : '—'}${dur ? ` (${dur})` : ''}`}
                      </span>
                    </div>
                    {(d.mood || d.topic) && (
                      <div className="pt-day-badges">
                        {d.mood && <span className="pt-chip">{m ? `${m.emoji} ${m.label}` : d.mood}</span>}
                        {d.topic && <span className="pt-chip pt-chip--topic">{d.topic}</span>}
                      </div>
                    )}
                    {d.note && <p className="pt-day-comment">“{d.note}”</p>}
                  </li>
                )
              })}
              {days && days.length === 0 && <li><span className="vp-body">No classes recorded yet.</span></li>}
            </ol>
          </section>
        </div>

        <div className="pt-side">
          {activeCard && (
            <section className="pt-card" aria-label="Vision Pass">
              <p className="vp-kicker">{parent && parentPassDoc ? 'Parent Guardian Pass · Apple & Google Wallet' : 'Student Vision Pass'}</p>
              <PassCard p={activeCard} compact />
              <p className="pt-sub" style={{ marginBottom: '0.85rem' }}>
                {tierOf(activeCard.points).tier.name} · {activeCard.points || 0} Vision Points{activeCard.est ? ` · Est ${activeCard.est}%` : ''}
              </p>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <Link href={`${PASS_PATH}/${activeCard.code}`} className="vp-btn vp-btn--gold vp-btn--wide">
                  Open {parent && parentPassDoc ? 'Parent Wallet Pass' : 'Vision Pass'} · Add to Apple/Google Wallet
                </Link>
                {parentPassDoc && studentPass && (
                  <Link href={`${PASS_PATH}/${parent ? studentPass.code : parentPassDoc.code}`} className="vp-btn vp-btn--wide">
                    View {parent ? `${first}'s Student Pass` : 'Parent Guardian Pass'}
                  </Link>
                )}
              </div>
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
              <p className="vp-kicker">Latest Note from Teacher</p>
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
            <p className="vp-body">This is a staff account. The door scanner, desk QR binder and every student are in the admin panel.</p>
            <Link href="/admin?tab=Passes" className="vp-btn vp-btn--gold">Open the admin panel</Link>
            <button type="button" className="vp-link-btn" onClick={() => signOut(auth)}>Sign out</button>
          </div>
        ) : !me.studentId ? (
          <div className="pt-wrap">
            <p className="vp-body">This login is not linked to a student yet. Please ask the institute to link it.</p>
            <button type="button" className="vp-link-btn" onClick={() => signOut(auth)}>Sign out</button>
          </div>
        ) : <Home me={me} />}
    </main>
  )
}
