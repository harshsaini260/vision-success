'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { collection, doc, getDoc, limit, onSnapshot, orderBy, query } from 'firebase/firestore'
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { db, auth } from '@/lib/firebase'
import { SITE, wa } from '@/lib/site'
import { PASS_PATH, clock, doorDuration, moodMeta, tierOf } from '@/lib/pass'
import { rupees } from '@/lib/fees'
import { calcTrialStats, sortTrialsDesc } from '@/lib/trials'
import { normalizeLoginIdentifier } from '@/components/pass/studentLifecycle'
import { PassCard } from '@/components/pass/VisionPass'
import { watchDoor } from '@/components/pass/door'
import HandwrittenReader from '@/components/portal/HandwrittenReader'
import ScienceArcade from '@/components/arcade/ScienceArcade'
import { AcademicRadar, GuardianBridge, InstituteNotices, StreakCalendar } from '@/components/portal/ParentInteractiveExtras'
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

const toYmdIst = (v) => {
  const d = v?.toDate?.() || (v ? new Date(v) : null)
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }) : ''
}

function weekRhythm(days = []) {
  const attended = new Set(
    (days || [])
      .filter((d) => d.present !== false && d.inTime)
      .map((d) => toYmdIst(d.date))
      .filter(Boolean),
  )
  const nowIst = toYmdIst(new Date())
  const todayUtc = new Date(`${nowIst}T00:00:00Z`)
  const dow = todayUtc.getUTCDay() // 0 Sun .. 6 Sat
  const mondayOffset = dow === 0 ? -6 : 1 - dow
  return ['M', 'T', 'W', 'T', 'F', 'S'].map((lbl, idx) => {
    const dt = new Date(todayUtc.getTime() + (mondayOffset + idx) * 86400000)
    const ymd = dt.toISOString().slice(0, 10)
    return { lbl, ymd, hit: attended.has(ymd) }
  })
}

function SignIn() {
  const [role, setRole] = useState('student')
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get('role') === 'parent') {
        setRole('parent')
      }
    } catch {}
  }, [])
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const go = async (e) => {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    try {
      const loginEmail = normalizeLoginIdentifier(email)
      await signInWithEmailAndPassword(auth, loginEmail, pw)
    } catch (err) {
      setMsg({ 'auth/invalid-credential': 'That Login ID/email and password do not match.', 'auth/too-many-requests': 'Too many tries. Wait a minute.', 'auth/network-request-failed': 'No internet.' }[err.code] || 'Could not sign in.')
    }
    setBusy(false)
  }
  const reset = async () => {
    const clean = email.trim()
    if (!clean) return setMsg('Type your Login ID or email above, then tap “Forgot password”.')
    if (!clean.includes('@')) return setMsg('Short Login IDs reset at the institute desk — ask Surinder Sir on WhatsApp for a new password.')
    try { await sendPasswordResetEmail(auth, clean); setMsg('A reset link is on its way to your email.') } catch { setMsg('Could not send the reset email. Check the address.') }
  }
  const isParent = role === 'parent'
  return (
    <form className="pt-signin" onSubmit={go}>
      <img src="/images/pola/pola-ink-gold.webp" alt="" width="614" height="640" className="pt-pola" />
      <p className="vp-kicker">Vision Success · Student &amp; Parent Login Portal</p>
      <div className="flex flex-wrap gap-2 mb-3" role="tablist" aria-label="Portal login role">
        <button
          type="button"
          role="tab"
          aria-selected={!isParent}
          onClick={() => setRole('student')}
          className={`pt-pill ${!isParent ? 'is-on' : ''}`}
        >
          🎓 Student Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isParent}
          onClick={() => setRole('parent')}
          className={`pt-pill ${isParent ? 'is-on' : ''}`}
        >
          👨‍👩‍👦 Parent Login
        </button>
      </div>
      <h1 className="vp-h1">
        {isParent ? <>Every arrival, score &amp; fee, <em>live for parents.</em></> : <>50 deep notes, flashcards &amp; <em>12 labs unlocked.</em></>}
      </h1>
      <p className="vp-body">
        {isParent
          ? 'Sign in with your Parent Login ID or email to watch real-time check-in/out timings, daily 1–10 teacher remarks, test trends, fees & your Guardian Wallet Pass.'
          : 'Sign in with your unique Student Login ID (e.g. aditi.10) issued by Surinder Sir to open all 50 multi-page notes, Easy Story Mode, Flashcard Sprint, Organic Road-Map & 12 Vision XP labs.'}
      </p>
      <label className="pt-field">
        <span>{isParent ? 'Parent Login ID or Email' : 'Student Login ID or Email'}</span>
        <input type="text" autoComplete="username" autoCapitalize="none" autoCorrect="off" placeholder={isParent ? 'e.g. parent.aditi or name@gmail.com' : 'e.g. aditi.10 or name@gmail.com'} value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label className="pt-field"><span>Password</span><input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
      {msg && <p className="pt-msg" role="alert">{msg}</p>}
      <button className="vp-btn vp-btn--gold vp-btn--wide" disabled={busy}>{busy ? 'Signing in…' : isParent ? 'Sign in as Parent →' : 'Sign in to Student Vault →'}</button>
      <button type="button" className="vp-link-btn" onClick={reset}>Forgot password</button>
      <p className="vp-fine">Need your unique Login ID? <a href={wa(`Namaste ${SITE.contactName}! Please share my unique ${role} portal Login ID & password for Vision Success. Student name: ___`)} target="_blank" rel="noopener noreferrer">Ask Surinder Sir on WhatsApp</a>.</p>
    </form>
  )
}

function DailyBriefing({ door, s, days = [], stats, first, parent }) {
  const dur = door?.outTime ? doorDuration(door.inAt, door.outAt, door.inTime, door.outTime) : ''
  const mood = door?.mood ? moodMeta(door.mood) : null

  const ratedDays = (days || []).filter((d) => Number.isFinite(Number(d.rating)) && d.rating != null)
  const avgRating = ratedDays.length
    ? (ratedDays.reduce((sum, d) => sum + Number(d.rating), 0) / ratedDays.length).toFixed(1)
    : null
  const activeRating = door?.rating ?? s?.lastClassRating ?? (ratedDays[0]?.rating ?? null)
  const ratingCls = activeRating == null ? '' : activeRating >= 8 ? 'is-high' : activeRating < 5 ? 'is-low' : ''
  const ratingCaption = activeRating == null
    ? 'Awaiting today’s class checkout score'
    : activeRating >= 9
      ? 'Peak Classroom Form'
      : activeRating >= 7
        ? 'Focused & Consistent'
        : activeRating >= 5
          ? 'Steady Progress'
          : 'Needs Guided Revision'

  const activeClasses = Array.isArray(door?.classesTaken) && door.classesTaken.length
    ? door.classesTaken
    : (Array.isArray(s?.lastClassesTaken) ? s.lastClassesTaken : [])
  const presentCount = (days || []).filter((d) => d.present !== false && d.inTime).length
  const latestNote = door?.note || s?.teacherNote || ''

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

      {/* WAO Executive Daily Cockpit */}
      <section className="pt-wao-card" aria-label="Daily performance and class log">
        <div className="pt-wao-top">
          <div style={{ minWidth: 0 }}>
            <p className="vp-kicker" style={{ marginBottom: '0.25rem' }}>
              {parent ? 'Guardian Executive Briefing · Real-Time' : 'Daily Telemetry Briefing · Real-Time'}
            </p>
            <h2 className="vp-h2" style={{ margin: 0, fontSize: 'clamp(1.25rem, 3.2vw, 1.65rem)' }}>
              {door?.rating ? <>Today&apos;s Class Score: <em>{door.rating}/10</em></> : <>Classes &amp; <em>Daily Performance</em></>}
            </h2>
            {activeClasses.length > 0 ? (
              <div className="pt-wao-classes" style={{ marginTop: '0.65rem' }}>
                {activeClasses.map((c, idx) => (
                  <span key={`${c.subject}-${idx}`} className="pt-class-slot">
                    <span>📚 {c.subject}</span>
                    {c.time && <small>{c.time}</small>}
                  </span>
                ))}
              </div>
            ) : door?.topic ? (
              <div className="pt-wao-classes" style={{ marginTop: '0.65rem' }}>
                <span className="pt-class-slot">📖 Topic: {door.topic}</span>
              </div>
            ) : (
              <p className="pt-sub" style={{ marginTop: '0.45rem' }}>
                Individual subject slots &amp; class timings appear right here as soon as the desk logs today&apos;s session.
              </p>
            )}
          </div>

          <div className="pt-wao-ring">
            <div className={`pt-wao-score ${ratingCls}`}>
              {activeRating != null ? `${activeRating}` : '—'}
            </div>
            <div className="pt-wao-ring-copy">
              <b>{activeRating != null ? `${activeRating}/10 Score` : 'Score Pending'}</b>
              <small>{ratingCaption}</small>
            </div>
          </div>
        </div>

        {(latestNote || door?.mood) && (
          <div className="pt-hand-slip">
            <div className="pt-hand-slip-head">
              <span>✍ Surinder Sir’s Personal Desk Slip</span>
              {door?.mood && <span>{mood ? `${mood.emoji} ${mood.label}` : door.mood}</span>}
            </div>
            <p>“{latestNote || `Logged as ${door.mood} in class today.`}”</p>
          </div>
        )}

        <div className="pt-trust-row">
          <div className="pt-trust-pill">
            <span>🛡️</span>
            <div>
              <b>{presentCount} Gate Check-Ins</b>
              <small>Biometric / QR verified (30d)</small>
            </div>
          </div>
          <div className="pt-trust-pill">
            <span>⭐</span>
            <div>
              <b>{avgRating ? `${avgRating}/10 Avg Score` : 'Daily 1–10 Track'}</b>
              <small>{ratedDays.length ? `Across ${ratedDays.length} rated classes` : 'Evaluated every session'}</small>
            </div>
          </div>
          <div className="pt-trust-pill">
            <span>📈</span>
            <div>
              <b>{stats?.best != null ? `Best ${stats.best}%` : 'Personal Mentorship'}</b>
              <small>{stats?.avg != null ? `Mock Avg: ${stats.avg}%` : 'Max 15 students per batch'}</small>
            </div>
          </div>
        </div>
      </section>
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
  const [customNotes, setCustomNotes] = useState([])
  const [noteConfig, setNoteConfig] = useState({})
  const [myNotes, setMyNotes] = useState([])
  const [myPyq, setMyPyq] = useState([])
  const [notices, setNotices] = useState([])
  const [arcadeLab, setArcadeLab] = useState('chem')

  useEffect(() => {
    const u1 = onSnapshot(doc(db, 'students', sid), (d) => setS(d.exists() ? { id: d.id, ...d.data() } : false), () => setS(false))
    const u2 = watchDoor(sid, setDoor)
    const u3 = onSnapshot(query(collection(db, 'students', sid, 'attendance'), orderBy('date', 'desc'), limit(30)),
      (q) => setDays(q.docs.map((d) => d.data())), () => setDays([]))
    const u4 = onSnapshot(collection(db, 'students', sid, 'trials'),
      (q) => setTrials(sortTrialsDesc(q.docs)), () => setTrials([]))
    const u5 = onSnapshot(collection(db, 'notes'),
      (q) => setCustomNotes(q.docs.map((d) => ({ id: d.id, ...d.data() }))), () => setCustomNotes([]))
    const u6 = onSnapshot(doc(db, 'config', 'handwrittenNotes'),
      (d) => setNoteConfig(d.exists() ? d.data() : {}), () => setNoteConfig({}))
    const u7 = onSnapshot(collection(db, 'notices'),
      (q) => setNotices(q.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))),
      () => setNotices([]))
    return () => { u1(); u2(); u3(); u4(); u5(); u6(); u7() }
  }, [sid])

  const launchLab = (labId) => {
    setArcadeLab(labId)
    setTimeout(() => document.getElementById('science-arcade')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90)
  }

  useEffect(() => {
    if (!s?.passCode) return
    return onSnapshot(doc(db, 'passes', s.passCode), (d) => setStudentPass(d.exists() ? d.data() : null), () => setStudentPass(null))
  }, [s?.passCode])

  const resolvedParentCode = s?.parentPassCode || studentPass?.parentCode
  useEffect(() => {
    if (!resolvedParentCode) return
    return onSnapshot(doc(db, 'passes', resolvedParentCode), (d) => setParentPassDoc(d.exists() ? d.data() : null), () => setParentPassDoc(null))
  }, [resolvedParentCode])

  const rhythm = useMemo(() => weekRhythm(days || []), [days])
  const matrixKey = useMemo(() => JSON.stringify(s?.noteMatrix || {}), [s?.noteMatrix])

  useEffect(() => {
    if (!s || s === false) { setMyNotes([]); setMyPyq([]); return }
    let cancelled = false
    ;(async () => {
      try {
        const token = await auth.currentUser?.getIdToken()
        if (!token) return
        const res = await fetch('/api/notes', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        })
        const j = await res.json()
        if (!cancelled && res.ok && Array.isArray(j.notes)) {
          setMyNotes(j.notes)
          setMyPyq(Array.isArray(j.pyqPapers) ? j.pyqPapers : [])
        }
      } catch {}
    })()
    return () => { cancelled = true }
  }, [s?.id, s?.noteClass, s?.noteStream, s?.noteAccessMode, matrixKey, customNotes.length, noteConfig])

  if (s === null) return <div className="pt-wrap"><p className="vp-body">Loading your dashboard…</p></div>
  if (s === false) return <div className="pt-wrap"><p className="vp-body">This login is not linked to a student record yet. Please ask the institute.</p></div>

  const parent = me.role === 'parent'
  const first = String(s.name || '').split(' ')[0]
  const present = (days || []).filter((d) => d.present !== false && d.inTime).length
  const due = s.nextDueDate?.toDate?.()
  const stats = calcTrialStats(trials || [])
  const estScore = studentPass?.est || stats.latest || (s.lastExamPercent != null ? Math.round(s.lastExamPercent) : null)
  const activeCard = parent ? (parentPassDoc || studentPass) : (studentPass || parentPassDoc)
  const activePoints = studentPass?.points ?? s.xp ?? 0
  const rank = tierOf(activePoints)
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

      <DailyBriefing door={door} s={s} days={days} stats={stats} first={parent ? first : 'You'} parent={parent} />

      <div style={{ marginTop: '0.85rem' }}>
        <InstituteNotices notices={notices} />
      </div>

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

      {/* Rank Tier + This Week's Attendance Rhythm + Handwritten Vault Jump */}
      <section className="pt-tier-strip" aria-label="Tier progress and weekly study rhythm">
        <div className="pt-tier-meta">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <span className="pt-tier-pill">★ {rank.tier.name} Rank</span>
            <a href="#pt-vault" className="pt-chip" style={{ textDecoration: 'none' }}>
              ✍ {myNotes.length} Handwritten {myNotes.length === 1 ? 'Note' : 'Notes'} →
            </a>
            {myPyq.length > 0 && (
              <a href="#pt-pyq-vault" className="pt-chip pt-chip--topic" style={{ textDecoration: 'none' }}>
                🏛 {myPyq.length} Solved 10-Yr PYQs →
              </a>
            )}
          </div>
          <small>
            {rank.next
              ? `${rank.toNext} pts away from ${rank.next.name} (${rank.next.at} pts)`
              : 'Legend tier achieved · Full honours at Vision Success'}
          </small>
        </div>
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bone-dim)', marginBottom: '0.35rem' }}>
            This Week (Mon–Sat)
          </div>
          <div className="pt-rhythm" aria-label="Weekly attendance dots">
            {rhythm.map((d) => (
              <span key={d.ymd} title={d.ymd} className={`pt-rhythm-day ${d.hit ? 'is-hit' : ''}`}>
                {d.lbl}
              </span>
            ))}
          </div>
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

          {/* Surinder Sir Handwritten Notes & 10-Year Solved Board PYQ Engine */}
          <HandwrittenReader notes={myNotes} pyqPapers={myPyq} studentName={s.name || 'Student'} onLaunchLab={launchLab} />

          {/* Interactive Cartoon Science & Concept Arcade */}
          <ScienceArcade studentId={me.role === 'student' ? sid : ''} initialLab={arcadeLab} />

          {/* Interactive 30-Day Calendar Heatmap */}
          <StreakCalendar days={days} />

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
                const dayRating = Number.isFinite(Number(d.rating)) && d.rating != null ? Number(d.rating) : null
                const dayClasses = Array.isArray(d.classesTaken) ? d.classesTaken : []
                return (
                  <li key={i} className={absent ? 'is-absent' : ''}>
                    <div className="pt-day-top">
                      <b>{day(d.date)}</b>
                      <span className="pt-day-time">
                        {absent ? 'Absent' : `In ${t12(d.inAt, d.inTime)} · Out ${d.outTime ? t12(d.outAt, d.outTime) : '—'}${dur ? ` (${dur})` : ''}`}
                      </span>
                    </div>
                    {(dayRating != null || d.mood || dayClasses.length > 0 || d.topic) && (
                      <div className="pt-day-badges">
                        {dayRating != null && (
                          <span className={`pt-score-badge ${dayRating >= 8 ? 'is-high' : dayRating < 5 ? 'is-low' : ''}`}>
                            ★ {dayRating}/10
                          </span>
                        )}
                        {d.mood && <span className="pt-chip">{m ? `${m.emoji} ${m.label}` : d.mood}</span>}
                        {dayClasses.map((c, ci) => (
                          <span key={ci} className="pt-chip pt-chip--topic">
                            📚 {c.subject}{c.time ? ` (${c.time})` : ''}
                          </span>
                        ))}
                        {!dayClasses.length && d.topic && <span className="pt-chip pt-chip--topic">{d.topic}</span>}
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

          <AcademicRadar
            stats={stats}
            present={present}
            avgRating={(() => {
              const rs = (days || []).filter((d) => Number.isFinite(Number(d.rating)) && d.rating != null)
              return rs.length ? rs.reduce((sum, d) => sum + Number(d.rating), 0) / rs.length : null
            })()}
            xp={activePoints}
          />

          <GuardianBridge
            studentId={sid}
            studentName={s.name || first}
            parent={parent}
            feeBalance={Math.max(0, (s.feeTotal || 0) - (s.feePaid || 0))}
          />

          <button type="button" onClick={() => window.print()} className="vp-btn vp-btn--wide">
            🖨 Print Executive Progress Report
          </button>

          <a className="vp-btn vp-btn--wide" href={wa(`Namaste ${SITE.contactName}! I am ${parent ? `${first}'s parent` : first}. `)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={17} /> Message Surinder Sir Directly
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
