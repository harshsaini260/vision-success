'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import qrcode from 'qrcode-generator'
import toast from 'react-hot-toast'
import { collection, doc, getDoc, getDocs, limit, onSnapshot, query, updateDoc } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'
import { db, auth } from '@/lib/firebase'
import { SITE } from '@/lib/site'
import { DIRECTIONS, EARN, GUEST_PERK, GUEST_PERKS, TIERS, clock, crashSubjects, earn, fmtCode, passUrl, redeem, tierOf } from '@/lib/pass'
import { CRASH, CRASH_PATH } from '@/lib/crash'
import { rupees } from '@/lib/fees'
import { scanDoor, watchDoor } from '@/components/pass/door'
import { playFanfare } from '@/lib/fanfare'
import Icon from '@/components/Icon'
import Scribble from '@/components/Scribble'
import './pass.css'

/* ─── /pass/<code> — the Vision Pass (lib/pass.js says what it is) ───
   The student's phone keeps this page open at the desk; the desk scans the
   QR with any phone signed in to /admin, which opens this same page with
   the desk's buttons under it. Both are watching passes/{code}, so the
   moment the desk stamps it, the student's card takes the stamp. */

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const ago = (iso) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}
const dayOf = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }).toUpperCase()

async function celebrate(big) {
  try { navigator.vibrate?.(big ? [40, 60, 40] : 25) } catch {}
  if (reduced()) return
  try {
    const confetti = (await import('canvas-confetti')).default
    const colors = ['#D2B463', '#EBD9A8', '#ffffff', '#E8F0F7']
    confetti({ particleCount: big ? 140 : 60, spread: big ? 90 : 60, origin: { y: 0.35 }, colors, disableForReducedMotion: true })
    if (big) setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.3 }, colors }), 350)
  } catch {}
  if (big) playFanfare()
}

/* A number that counts up to where it is going. */
function useCountUp(target = 0) {
  const [n, setN] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (reduced() || from.current === target) { from.current = target; setN(target); return }
    const a = from.current, t0 = performance.now(), dur = 900
    let raf
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3)
      setN(Math.round(a + (target - a) * e))
      if (k < 1) raf = requestAnimationFrame(tick)
      else from.current = target
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return n
}

export function Qr({ value, label }) {
  const q = useMemo(() => {
    const qr = qrcode(0, 'M')
    qr.addData(value)
    qr.make()
    const n = qr.getModuleCount()
    let d = ''
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
    return { d, n }
  }, [value])
  return (
    <svg className="vp-qr" viewBox={`-2 -2 ${q.n + 4} ${q.n + 4}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect x="-2" y="-2" width={q.n + 4} height={q.n + 4} fill="#fff" />
      <path d={q.d} fill="#081428" />
    </svg>
  )
}

function Stamp({ at, word = 'REDEEMED' }) {
  return (
    <svg className="vp-stamp" viewBox="0 0 200 200" aria-label={`${word} on ${dayOf(at)}`} role="img">
      <defs>
        <path id="vp-arc-top" d="M 30 100 A 70 70 0 0 1 170 100" />
        <path id="vp-arc-bot" d="M 38 100 A 62 62 0 0 0 162 100" />
        <filter id="vp-ink"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="3" /></filter>
      </defs>
      <g filter="url(#vp-ink)" fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="92" strokeWidth="5" />
        <circle cx="100" cy="100" r="80" strokeWidth="2" />
      </g>
      <g filter="url(#vp-ink)" fill="currentColor" fontFamily="var(--font-engrave)" fontWeight="800">
        <text fontSize="17" letterSpacing="3"><textPath href="#vp-arc-top" startOffset="50%" textAnchor="middle">VISION SUCCESS</textPath></text>
        <text x="100" y="108" fontSize={word.length > 7 ? 30 : 36} textAnchor="middle" letterSpacing="1">{word}</text>
        <text fontSize="15" letterSpacing="3"><textPath href="#vp-arc-bot" startOffset="50%" textAnchor="middle">{dayOf(at)} · UNA</textPath></text>
      </g>
    </svg>
  )
}

/* The card itself: the front with the name and what it is good for, the back with the QR the desk scans. */
export function PassCard({ p, flipped = false, onFlip, compact = false }) {
  const student = p.kind === 'student'
  const crash = p.kind === 'crash'
  const subs = crash ? crashSubjects(p) : []
  const t = tierOf(p.points)
  const pts = useCountUp(p.points || 0)
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r || reduced()) return
    ref.current.style.setProperty('--vp-x', ((e.clientX - r.left) / r.width).toFixed(3))
    ref.current.style.setProperty('--vp-y', ((e.clientY - r.top) / r.height).toFixed(3))
  }
  return (
    <div ref={ref} className={`vp-card vp-card--${student ? 'student' : 'guest'} ${flipped ? 'is-flipped' : ''} ${compact ? 'vp-card--compact' : ''}`} onPointerMove={move}>
      <button type="button" className="vp-card-in" onClick={onFlip} aria-pressed={flipped} aria-label={flipped ? 'Show the front of the pass' : 'Show the QR code'} disabled={!onFlip}>
        <span className="vp-face vp-front">
          <span className="vp-guilloche" aria-hidden />
          <span className="vp-holo" aria-hidden />
          <img className="vp-crest" src="/images/shield.png" alt="" width="362" height="350" />
          <span className="vp-brand">Vision Pass</span>
          <span className="vp-chip">{student ? t.tier.name : crash ? (p.redeemedAt ? 'Joined' : 'Seat reserved') : p.redeemedAt ? 'Redeemed' : 'Admit one'}</span>
          <img className="vp-pola" src="/images/pola/pola-ink-gold.webp" alt="" width="614" height="640" />
          <span className="vp-who">
            <span className="vp-label">{student ? 'Member' : crash ? 'Seat for' : 'Guest'}</span>
            <span className="vp-name">{p.first}</span>
            <span className="vp-sub">{student ? p.batch || SITE.shortName : crash ? p.course : GUEST_PERK}</span>
          </span>
          <span className="vp-pts">
            {student ? (<><b>{pts.toLocaleString('en-IN')}</b><span>Vision Points</span></>)
              : crash ? (<><b>{rupees(CRASH.price * Math.max(1, subs.length))}</b><span>Board Crash Course</span></>)
              : (<><b>FREE</b><span>demo + counselling</span></>)}
          </span>
          <span className="vp-code">{fmtCode(p.code)}</span>
          {p.redeemedAt && !student && <Stamp at={p.redeemedAt} word={crash ? 'JOINED' : 'REDEEMED'} />}
        </span>
        <span className="vp-face vp-back">
          <Qr value={passUrl(p.code)} label={`QR code of Vision Pass ${fmtCode(p.code)}`} />
          <span className="vp-back-copy">
            <b>{fmtCode(p.code)}</b>
            <span>Show this at the desk</span>
            <small>{p.first} · {student ? `${t.tier.name} · ${p.points || 0} pts` : crash ? `Board Crash Course · ${subs.join(', ')}` : GUEST_PERK}</small>
          </span>
        </span>
      </button>
    </div>
  )
}

/* The estimated board score, as a dial: where you are, and the target tick. */
function Dial({ est, target }) {
  const v = useCountUp(est || 0)
  const R = 80, C = Math.PI * R
  const at = (x) => { const a = Math.PI * (1 - x / 100); return [100 + R * Math.cos(a), 100 - R * Math.sin(a)] }
  const [tx, ty] = at(target || 0)
  return (
    <figure className="vp-dial">
      <svg viewBox="0 0 200 116" role="img" aria-label={est ? `Estimated board score ${est} percent${target ? `, target ${target} percent` : ''}` : 'Estimated board score: after your first mock test'}>
        <defs>
          <linearGradient id="vp-dial-g" x1="0" x2="1"><stop offset="0" stopColor="#9C8138" /><stop offset="1" stopColor="#F2E3B3" /></linearGradient>
        </defs>
        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(232,240,247,.1)" strokeWidth="14" strokeLinecap="round" />
        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="url(#vp-dial-g)" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${(C * v) / 100} ${C}`} />
        {target > 0 && <line x1={tx} y1={ty} x2={100 + (tx - 100) * 1.16} y2={100 + (ty - 100) * 1.16} stroke="#E8F0F7" strokeWidth="3" strokeLinecap="round" />}
        <text x="100" y="92" textAnchor="middle" className="vp-dial-num">{est ? `${v}%` : '—'}</text>
      </svg>
      <figcaption>
        <b>Estimated board score</b>
        <span>{est ? (target ? `Target ${target}% · ${est >= target ? 'on track' : `${target - est} to go`}` : 'From your mock tests') : 'Appears after your first mock test'}</span>
      </figcaption>
    </figure>
  )
}

function Ladder({ points }) {
  const t = tierOf(points)
  return (
    <section className="vp-sec" aria-labelledby="vp-ladder">
      <p className="vp-kicker">Your tier</p>
      <h2 id="vp-ladder" className="vp-h2">{t.next ? <>{t.toNext.toLocaleString('en-IN')} points to <em>{t.next.name}</em></> : <>Legend. <em>The top of the ladder.</em></>}</h2>
      <ol className="vp-ladder" style={{ '--vp-fill': (t.index + t.progress) / (TIERS.length - 1) }}>
        {TIERS.map((x, i) => (
          <li key={x.name} className={i < t.index ? 'is-past' : i === t.index ? 'is-now' : ''}>
            <span className="vp-node" aria-hidden />
            <b>{x.name}</b>
            <small>{x.at.toLocaleString('en-IN')}</small>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Radar() {
  return (
    <section className="vp-sec vp-radar-sec" aria-labelledby="vp-radar">
      <div className="vp-radar" aria-hidden>
        <span /><span /><span />
        <i>50 m</i>
        <img src="/images/shield.png" alt="" width="362" height="350" />
      </div>
      <div>
        <p className="vp-kicker">Your pass knows the way</p>
        <h2 id="vp-radar" className="vp-h2">Within 50 metres of the institute, it taps you on the shoulder.</h2>
        <p className="vp-body">
          Once it is in Apple Wallet or Google Wallet, your phone puts this pass on the lock screen as you reach the door, with a line from us.
          Your phone does the checking, on the phone. Nobody, not us and not this website, ever learns where you are.
        </p>
      </div>
    </section>
  )
}

function WalletButtons({ code, wallet }) {
  const [ios, setIos] = useState(false)
  useEffect(() => { setIos(/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) }, [])
  if (!wallet.apple && !wallet.google) return null
  const apple = wallet.apple && <a key="a" className="vp-wallet" href={`/api/pass/${code}/apple`}><Icon name="wallet" size={18} /> Add to Apple Wallet</a>
  const google = wallet.google && <a key="g" className="vp-wallet" href={`/api/pass/${code}/google`} rel="noopener"><Icon name="wallet" size={18} /> Add to Google Wallet</a>
  return <div className="vp-wallets">{ios ? [apple, google] : [google, apple]}</div>
}

/* The ticket on paper: A5, black ink, the engraved Pola, the QR on a tear-off stub. Hidden on screen. */
function PrintTicket({ p, info, ink }) {
  const student = p.kind === 'student', crash = p.kind === 'crash'
  const subs = crash ? crashSubjects(p) : []
  const kind = student ? 'Member card' : crash ? 'Board Crash Course · seat' : 'Admit one · free demo class'
  const rows = student
    ? [['Batch', info?.batch || p.batch], ['Board', info?.board || p.board], ['Roll no.', info?.rollNo], ['Parent', info?.fatherName], ['Joined', info?.joined], ['Tier', `${tierOf(p.points).tier.name} · ${p.points || 0} Vision Points`]]
    : crash
      ? [['Class & subjects', p.course], ['Starts', p.when.replace(/^Starts /, '')], ['Course fee', `${rupees(CRASH.price * Math.max(1, subs.length))} · ${rupees(CRASH.price)} per subject`], ['Includes', `${CRASH.length}, full syllabus, ${CRASH.mocks} mock tests checked on the board pattern`]]
      : [['Course', p.course], ['When', p.when || 'We call you to fix the time'], ['Includes', GUEST_PERK]]
  return (
    <section className="vp-print" aria-hidden>
      <div className="vpp-ticket">
        <div className="vpp-main">
          <div className="vpp-head">
            <img src="/images/shield.png" alt="" width="362" height="350" />
            <div><b>VISION PASS</b><span>{SITE.name}, Una</span></div>
          </div>
          <p className="vpp-kind">{kind}</p>
          <h2 className="vpp-name">{info?.name || p.first}</h2>
          <dl className="vpp-facts">
            {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {ink && <img className="vpp-pola" src="/images/pola/pola-ink.webp" alt="" width="864" height="900" />}
        </div>
        <div className="vpp-stub">
          <Qr value={passUrl(p.code)} label="" />
          <b>{fmtCode(p.code)}</b>
          <span>Show this at the desk</span>
          {p.redeemedAt && <em>{crash ? 'Joined' : 'Redeemed'} · {dayOf(p.redeemedAt)}</em>}
        </div>
      </div>
      <p className="vpp-foot">{SITE.address} · {SITE.phoneDisplay} · visionsuccessuna.com</p>
    </section>
  )
}

/* Today at the door, live, for whoever may see it: the desk, the student, the linked parent. */
function DoorLine({ door }) {
  if (door === undefined) return null
  const state = !door?.inTime ? ['out', 'Not in yet today'] : door.outTime ? ['left', `In ${door.inAt ? clock(door.inAt) : door.inTime} · left ${door.outAt ? clock(door.outAt) : door.outTime}`] : ['in', `At the institute since ${door.inAt ? clock(door.inAt) : door.inTime}`]
  return <p className={`vp-door vp-door--${state[0]}`}><span aria-hidden /> {state[1]}</p>
}

/* The enrolled student's record: everything the institute holds about the enrolment, for insiders only. */
function Enrollment({ info, door, staff }) {
  if (!info) return null
  const rows = [['Name', info.name], ['Roll no.', info.rollNo], ['Batch', info.batch], ['Class group', info.classGroup], ['Board', info.board],
    ['Parent / guardian', info.fatherName], ['Joined', info.joined], ...(staff ? [['Phone', info.phone]] : [])]
  return (
    <section className="vp-sec vp-enrol" aria-labelledby="vp-enrol">
      <p className="vp-kicker">{staff ? 'Enrolment · desk view' : 'Enrolment'}</p>
      <h2 id="vp-enrol" className="vp-h2">{info.name}</h2>
      <DoorLine door={door} />
      <dl className="vp-facts vp-facts--enrol">
        {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}

/* The desk's buttons, shown only to a phone signed in to /admin (the rules would refuse anyone else anyway). */
function Desk({ p }) {
  const [busy, setBusy] = useState(false)
  const door = async () => {
    setBusy(true)
    try {
      const r = await scanDoor(p.studentId)
      const at = r.today.inAt || r.today.outAt
      toast.success({ in: `IN · ${p.first} · ${clock(r.today.inAt)}`, out: `OUT · ${p.first} · ${clock(r.today.outAt)}`, done: `${p.first} has already gone home today`, again: 'Already scanned in a moment ago' }[r.dir] || 'Done')
      if (at) try { navigator.vibrate?.(30) } catch {}
    } catch (e) {
      console.error(e)
      toast.error(e?.code === 'permission-denied' ? 'Only a staff login can mark the door.' : 'Could not mark the door. Check the internet.')
    } finally {
      setBusy(false)
    }
  }
  const [open, setOpen] = useState(true)
  const [est, setEst] = useState(p.est || '')
  const [target, setTarget] = useState(p.target || '')
  const student = p.kind === 'student'
  const act = async (fields, done) => {
    setBusy(true)
    try {
      await updateDoc(doc(db, 'passes', p.code), fields)
      fetch(`/api/pass/${p.code}/sync`, { method: 'POST' }).catch(() => {})
      toast.success(done)
    } catch (e) {
      console.error(e)
      toast.error(e?.code === 'permission-denied' ? 'Only a staff login can stamp passes.' : 'Could not save. Check the internet and try again.')
    } finally {
      setBusy(false)
    }
  }
  const saveEst = () => {
    const e = Math.max(0, Math.min(100, Math.round(Number(est) || 0))), g = Math.max(0, Math.min(100, Math.round(Number(target) || 0)))
    const at = new Date().toISOString()
    act({ est: e, target: g, log: [...(p.log || []), { t: `Estimated board score: ${e}%`, pts: 0, at }].slice(-12), updatedAt: at }, `Estimate set to ${e}%`)
  }
  const fromApp = async () => {
    try {
      const s = await getDoc(doc(db, 'students', p.studentId))
      if (!s.exists()) return toast.error('This student is no longer in the app.')
      const d = s.data()
      await act({ streak: Number(d.streak) || 0, updatedAt: new Date().toISOString() }, `Streak updated: ${Number(d.streak) || 0} days`)
      if (d.lastExamPercent != null && !est) setEst(Math.round(d.lastExamPercent))
    } catch { toast.error('Could not read the app record.') }
  }
  return (
    <aside className={`vp-desk ${open ? 'is-open' : ''}`} aria-label="Desk controls">
      <button type="button" className="vp-desk-tab" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="vp-desk-dot" /> Desk mode · {p.first} <Icon name={open ? 'arrowDown' : 'arrowUp'} size={16} />
      </button>
      {open && (
        <div className="vp-desk-body">
          {!student && (
            p.redeemedAt
              ? <p className="vp-desk-note">{p.kind === 'crash' ? 'Joined' : 'Redeemed'} {ago(p.redeemedAt)}. Visits: {p.visits || 1}.</p>
              : <button type="button" className="vp-btn vp-btn--gold vp-btn--wide" disabled={busy}
                  onClick={() => act(redeem(p), p.kind === 'crash' ? 'Stamped. Welcome to the crash course!' : 'Stamped. Enjoy the class!')}>
                  {p.kind === 'crash' ? 'Stamp it: joined the Board Crash Course' : `Stamp it: ${GUEST_PERK}`}
                </button>
          )}
          {student && (
            <>
              {p.studentId && (
                <button type="button" className="vp-btn vp-btn--gold vp-btn--wide" disabled={busy} onClick={door}>
                  Scan at the door: in / out
                </button>
              )}
              <div className="vp-desk-earn">
                {EARN.map((x) => (
                  <button key={x.k} type="button" className="vp-btn" disabled={busy} onClick={() => act(earn(p, x), `+${x.pts} · ${x.label}`)}>
                    <b>+{x.pts}</b> {x.label}
                  </button>
                ))}
              </div>
              <div className="vp-desk-est">
                <label>Estimate % <input inputMode="numeric" value={est} onChange={(e) => setEst(e.target.value.replace(/\D/g, '').slice(0, 3))} placeholder="87" /></label>
                <label>Target % <input inputMode="numeric" value={target} onChange={(e) => setTarget(e.target.value.replace(/\D/g, '').slice(0, 3))} placeholder="95" /></label>
                <button type="button" className="vp-btn vp-btn--gold" disabled={busy || est === ''} onClick={saveEst}>Save</button>
              </div>
              {p.studentId && <button type="button" className="vp-link-btn" disabled={busy} onClick={fromApp}>Refresh streak from the student app</button>}
            </>
          )}
        </div>
      )}
    </aside>
  )
}

export default function VisionPass({ code, wallet }) {
  const [p, setP] = useState(undefined)   // undefined: loading · null: no such pass
  const [live, setLive] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const [bubble, setBubble] = useState(null)
  const [desk, setDesk] = useState(false)
  const [me, setMe] = useState(null)            // the signed-in viewer's own user record (role, studentId), if any
  const [info, setInfo] = useState(null)        // the enrolled student's record, for insiders
  const [door, setDoor] = useState(undefined)
  const [ink, setInk] = useState(false)         // the print engraving loads only when someone prints
  const prev = useRef(null)

  useEffect(() => onSnapshot(
    doc(db, 'passes', code),
    (s) => { setLive(!s.metadata.fromCache); setP(s.exists() ? s.data() : null) },
    () => { setLive(false); setP(null) },
  ), [code])

  // what changed since the last snapshot: a stamp, or new points
  useEffect(() => {
    const a = prev.current
    prev.current = p
    if (!a || !p) return
    if (!a.redeemedAt && p.redeemedAt) { setFlipped(false); celebrate(true) }
    const gain = (p.points || 0) - (a.points || 0)
    if (gain > 0) {
      const last = (p.log || [])[(p.log || []).length - 1]
      setFlipped(false)
      const up = tierOf(p.points).index > tierOf(a.points).index
      setBubble({ k: Date.now(), text: up ? tierOf(p.points).tier.name : `+${gain}`, sub: up ? `You are a ${tierOf(p.points).tier.name} now` : last?.t || 'Vision Points' })
      celebrate(up || gain >= 50)
    }
    if ((p.est || 0) !== (a.est || 0) && p.est) setBubble({ k: Date.now(), text: `${p.est}%`, sub: 'New estimate' })
  }, [p])
  useEffect(() => { if (!bubble) return; const t = setTimeout(() => setBubble(null), 2600); return () => clearTimeout(t) }, [bubble])

  // who is looking: the desk (an admin-only read succeeds), or a student / parent signed in to the portal
  useEffect(() => onAuthStateChanged(auth, async (u) => {
    if (!u) { setDesk(false); setMe(null); return }
    try { await getDocs(query(collection(db, 'passes'), limit(1))); setDesk(true) } catch { setDesk(false) }
    try { const s = await getDoc(doc(db, 'users', u.uid)); setMe(s.exists() ? s.data() : null) } catch { setMe(null) }
  }), [])
  const sid = p?.kind === 'student' ? p.studentId : ''
  const insider = !!sid && (desk || me?.studentId === sid)
  useEffect(() => {
    if (!insider) return
    getDoc(doc(db, 'students', sid)).then((s) => {
      if (!s.exists()) return
      const d = s.data()
      const j = d.joinedDate?.toDate?.()
      setInfo({ ...d, joined: j ? j.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '' })
    }).catch(() => {})
    return watchDoor(sid, setDoor)
  }, [insider, sid])
  const printNow = () => {
    setInk(true)
    setTimeout(() => window.print(), 900)        // time for the engraving to arrive before the print dialog
  }
  useEffect(() => {
    if (p && new URLSearchParams(window.location.search).get('print') === '1') printNow()
  }, [!!p])

  const share = async () => {
    const url = passUrl(code)
    try {
      if (navigator.share) await navigator.share({ title: 'My Vision Pass', url })
      else { await navigator.clipboard.writeText(url); toast.success('Link copied') }
    } catch {}
  }

  if (p === undefined) {
    return <main className="vp vp--loading"><div className="vp-wrap"><div className="vp-card vp-card--ghost" aria-busy="true" aria-label="Loading your pass" /></div></main>
  }
  if (p === null) {
    return (
      <main className="vp">
        <div className="vp-wrap vp-missing">
          <img src="/images/pola/pola-3d-left-320.webp" alt="" width="160" height="168" />
          <h1 className="vp-h1">This pass is not in our book.</h1>
          <p className="vp-body">Check the link, or book a free demo class and we will make you a new one.</p>
          <Link href="/appointment" className="vp-btn vp-btn--gold">Book a free demo class</Link>
        </div>
      </main>
    )
  }

  const student = p.kind === 'student'
  const crash = p.kind === 'crash'
  const anyWallet = wallet.apple || wallet.google
  return (
    <main className={`vp ${desk ? 'has-desk' : ''}`}>
      <div className="vp-wrap">
        <header className="vp-top">
          <p className="vp-kicker">{student ? 'Member card' : crash ? 'Board Crash Course' : 'Your free demo class'} · {SITE.shortName}, Una</p>
          <h1 className="vp-h1">{student ? <>Hi {p.first.split(' ')[0]}. <em>Every class counts here.</em></> : crash ? <>{p.first}, your seat is <em>reserved.</em></> : <>{p.first}, your seat is <em>booked.</em></>}</h1>
          <p className={`vp-live ${live ? 'is-live' : ''}`}><span aria-hidden /> {live ? 'Live: stamps land here the second the desk scans' : 'Connecting…'}</p>
        </header>

        <div className="vp-stage">
          <PassCard p={p} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
          {bubble && <p key={bubble.k} className="vp-bubble" role="status"><b>{bubble.text}</b> {bubble.sub}</p>}
        </div>
        <p className="vp-hint"><Scribble color="gold" rotate={-2}>{flipped ? 'tap again for the front' : 'tap the card for your QR'}</Scribble></p>

        <div className="vp-actions">
          <button type="button" className="vp-btn vp-btn--gold" onClick={() => setFlipped(true)}><Icon name="qr" size={17} /> Show at the desk</button>
          <WalletButtons code={code} wallet={wallet} />
          <button type="button" className="vp-btn" onClick={printNow}><Icon name="download" size={17} /> Print the ticket</button>
        </div>

        {student && insider && <Enrollment info={info} door={door} staff={desk} />}

        {student ? (
          <>
            <section className="vp-stats" aria-label="Your numbers">
              <Dial est={p.est} target={p.target} />
              <div className="vp-stat"><b>{p.streak || 0}</b><span>day streak</span><small>from the student app</small></div>
              <div className="vp-stat"><b>{p.visits || 0}</b><span>check-ins</span><small>at the desk</small></div>
            </section>
            <Ladder points={p.points || 0} />
            <section className="vp-sec" aria-labelledby="vp-earn">
              <p className="vp-kicker">How points land</p>
              <h2 id="vp-earn" className="vp-h2">Show the card at the desk. <em>The desk does the rest.</em></h2>
              <ul className="vp-earn">
                {EARN.map((x) => <li key={x.k}><b>+{x.pts}</b>{x.label}</li>)}
              </ul>
            </section>
            {(p.log || []).length > 0 && (
              <section className="vp-sec" aria-labelledby="vp-log">
                <p className="vp-kicker">Recent</p>
                <h2 id="vp-log" className="vp-h2">What the desk has written</h2>
                <ol className="vp-log">
                  {[...p.log].reverse().map((l) => (
                    <li key={l.at}><b>{l.pts ? `+${l.pts}` : '•'}</b><span>{l.t}</span><time dateTime={l.at}>{ago(l.at)}</time></li>
                  ))}
                </ol>
              </section>
            )}
          </>
        ) : crash ? (
          <>
            <section className="vp-sec" aria-labelledby="vp-seat">
              <p className="vp-kicker">Your seat</p>
              <h2 id="vp-seat" className="vp-h2">One month. The whole syllabus. <em>{CRASH.mocks} mock tests.</em></h2>
              <dl className="vp-facts">
                <div><dt>Class &amp; subjects</dt><dd>{p.course}</dd></div>
                <div><dt>Starts</dt><dd>{p.when.replace(/^Starts /, '')}</dd></div>
                <div><dt>Course fee</dt><dd>{rupees(CRASH.price * Math.max(1, crashSubjects(p).length))}</dd></div>
                <div><dt>Status</dt><dd>{p.redeemedAt ? `Joined ${ago(p.redeemedAt)}` : 'Reserved · pay at the desk'}</dd></div>
              </dl>
            </section>
            <section className="vp-sec" aria-labelledby="vp-how">
              <p className="vp-kicker">What happens next</p>
              <h2 id="vp-how" className="vp-h2">Three steps to your first class.</h2>
              <ol className="vp-steps">
                <li><b>We call you</b><span>To confirm your subjects and the timing. Or WhatsApp {SITE.phoneDisplay} any time.</span></li>
                <li><b>Join at the desk</b><span>Show this ticket, pay the course fee, and the desk stamps it: joined.</span></li>
                <li><b>{CRASH.startLabel}</b><span>Full syllabus revision begins. Every mock test checked on the board pattern under Surinder Sir&rsquo;s guidance.</span></li>
              </ol>
              <Link href={CRASH_PATH} className="vp-link-btn">Everything about the Board Crash Course</Link>
            </section>
          </>
        ) : (
          <>
            <section className="vp-sec" aria-labelledby="vp-perks">
              <p className="vp-kicker">What this pass gets you</p>
              <h2 id="vp-perks" className="vp-h2">Two things, both free, both <em>yours.</em></h2>
              <ul className="vp-perks">
                {GUEST_PERKS.map(([h, d]) => <li key={h}><Icon name="check" size={18} /><div><b>{h}</b><span>{d}</span></div></li>)}
              </ul>
              <dl className="vp-facts">
                {p.course && <div><dt>Course</dt><dd>{p.course}</dd></div>}
                <div><dt>When</dt><dd>{p.when || 'We call you to fix the time'}</dd></div>
                <div><dt>Status</dt><dd>{p.redeemedAt ? `Redeemed ${ago(p.redeemedAt)}` : 'Valid'}</dd></div>
              </dl>
            </section>
            <section className="vp-sec" aria-labelledby="vp-how">
              <p className="vp-kicker">How it works</p>
              <h2 id="vp-how" className="vp-h2">Three steps, no paperwork.</h2>
              <ol className="vp-steps">
                <li><b>Keep it</b><span>{anyWallet ? 'Add it to your wallet, or keep this page.' : 'Bookmark this page, or keep the link we sent.'}</span></li>
                <li><b>Come in</b><span>{SITE.address.split(',').slice(0, 2).join(',')}, Una. {SITE.hours}.</span></li>
                <li><b>Show the QR</b><span>The desk scans it and your card is stamped, live, right on your screen.</span></li>
              </ol>
            </section>
          </>
        )}

        {anyWallet && <Radar />}

        <section className="vp-sec vp-find" aria-label="Find the institute">
          <a className="vp-btn" href={DIRECTIONS} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={17} /> Directions</a>
          <a className="vp-btn" href={`tel:${SITE.phoneTel}`}><Icon name="phone" size={17} /> Call</a>
          <button type="button" className="vp-btn" onClick={share}><Icon name="share" size={17} /> Share</button>
        </section>
        <p className="vp-fine">This pass shows your first name only. Keep the link to yourself: whoever has it can see the card.</p>
      </div>
      {desk && <Desk key={p.updatedAt} p={p} />}
      <PrintTicket p={p} info={insider ? info : null} ink={ink} />
    </main>
  )
}
