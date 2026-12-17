'use client'

import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { clock, doorDuration, moodMeta } from '@/lib/pass'
import { sfxBoing, sfxChime } from '@/lib/sfx'

/* ─── INTERACTIVE PARENT & STUDENT PORTAL MODULES ───
   1. StreakCalendar: tappable 30-day attendance + 1-10 performance heatmap grid
   2. AcademicRadar: 5-axis SVG skill spider chart Parents love at a glance
   3. GuardianBridge: 2-way pre-inform absence & fee payment receipt claim (firestore.rules compliant)
   4. InstituteNotices: live notices published by Surinder Sir's Desk Console */

const toYmd = (v) => {
  const d = v?.toDate?.() || (v ? new Date(v) : null)
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }) : ''
}

export function StreakCalendar({ days = [] }) {
  const [selectedYmd, setSelectedYmd] = useState('')

  const { tiles, byYmd } = useMemo(() => {
    const map = new Map()
    ;(days || []).forEach((d) => {
      const k = toYmd(d.date)
      if (k) map.set(k, d)
    })
    const nowIst = toYmd(new Date())
    const todayUtc = new Date(`${nowIst}T00:00:00Z`)
    const out = []
    for (let i = 29; i >= 0; i--) {
      const dt = new Date(todayUtc.getTime() - i * 86400000)
      const ymd = dt.toISOString().slice(0, 10)
      out.push({
        ymd,
        num: dt.getUTCDate(),
        mon: dt.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' }),
        rec: map.get(ymd) || null,
      })
    }
    return { tiles: out, byYmd: map }
  }, [days])

  const inspected = selectedYmd ? byYmd.get(selectedYmd) : null

  return (
    <section className="pt-card" aria-labelledby="pt-cal">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
        <div>
          <p className="vp-kicker" style={{ marginBottom: '0.2rem' }}>30-Day Consistency Quilt</p>
          <h2 id="pt-cal" className="vp-h2" style={{ marginBottom: 0 }}>
            Tap any day to <em>inspect timings &amp; score</em>
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', fontSize: '0.7rem', color: 'var(--bone-dim)' }}>
          <span>🟨 9–10/10 Peak</span>
          <span>🟩 Present</span>
          <span>⬜ Off</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: '0.35rem' }}>
        {tiles.map((t) => {
          const r = t.rec
          const present = r && r.present !== false && r.inTime
          const score = r?.rating != null ? Number(r.rating) : null
          const isPeak = present && score >= 9
          const isSel = selectedYmd === t.ymd
          return (
            <button
              key={t.ymd}
              type="button"
              onClick={() => { sfxBoing(); setSelectedYmd(isSel ? '' : t.ymd) }}
              title={`${t.ymd}${score ? ` · ${score}/10` : ''}`}
              style={{
                padding: '0.38rem 0.15rem',
                borderRadius: '10px',
                cursor: 'pointer',
                border: isSel
                  ? '2px solid #FFFFFF'
                  : isPeak
                    ? '1.5px solid #FACC15'
                    : present
                      ? '1px solid rgba(61,220,132,0.5)'
                      : '1px solid rgba(226,236,248,0.1)',
                background: isPeak
                  ? 'rgba(250, 204, 21, 0.24)'
                  : present
                    ? 'rgba(61, 220, 132, 0.18)'
                    : 'rgba(255,255,255,0.03)',
                color: isPeak ? '#FEF08A' : present ? '#86EFAC' : 'rgba(226,236,248,0.45)',
                font: '700 0.72rem/1 var(--font-ui)',
                display: 'grid',
                placeItems: 'center',
                gap: '0.12rem',
              }}
            >
              <span>{t.num}</span>
              <span style={{ fontSize: '0.58rem', opacity: 0.9 }}>{score ? `${score}★` : present ? '✓' : '·'}</span>
            </button>
          )
        })}
      </div>

      {selectedYmd && (
        <div
          style={{
            marginTop: '0.8rem',
            padding: '0.85rem 1rem',
            borderRadius: '14px',
            background: 'rgba(6, 14, 27, 0.65)',
            border: '1px solid rgba(var(--accent-rgb), 0.36)',
            display: 'grid',
            gap: '0.35rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <b style={{ color: 'var(--accent-light)', fontSize: '0.86rem' }}>📅 {selectedYmd}</b>
            <button type="button" onClick={() => setSelectedYmd('')} className="pt-chip cursor-pointer">Close ×</button>
          </div>
          {!inspected || !inspected.inTime ? (
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--bone-dim)' }}>No institute gate scan recorded on this date.</p>
          ) : (
            <>
              <div style={{ fontSize: '0.85rem', color: '#86EFAC', fontWeight: 600 }}>
                In {inspected.inAt ? clock(inspected.inAt) : inspected.inTime} · Out {inspected.outTime ? (inspected.outAt ? clock(inspected.outAt) : inspected.outTime) : 'Active'}
                {inspected.outTime && ` (${doorDuration(inspected.inAt, inspected.outAt, inspected.inTime, inspected.outTime)})`}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {inspected.rating != null && <span className="pt-score-badge is-high">★ {inspected.rating}/10 Score</span>}
                {inspected.mood && <span className="pt-chip">{moodMeta(inspected.mood)?.emoji || '🌟'} {inspected.mood}</span>}
                {Array.isArray(inspected.classesTaken) && inspected.classesTaken.map((c, i) => (
                  <span key={i} className="pt-chip pt-chip--topic">📚 {c.subject}{c.time ? ` · ${c.time}` : ''}</span>
                ))}
              </div>
              {inspected.note && <p className="pt-day-comment">“{inspected.note}”</p>}
            </>
          )}
        </div>
      )}
    </section>
  )
}

export function AcademicRadar({ stats, present, avgRating, xp }) {
  const dims = [
    { label: 'Mocks', val: Math.min(100, Math.max(25, stats?.avg ?? stats?.latest ?? 62)) },
    { label: 'Peak %', val: Math.min(100, Math.max(25, stats?.best ?? stats?.latest ?? 65)) },
    { label: 'Presence', val: Math.min(100, Math.max(25, Math.round((present / 24) * 100))) },
    { label: 'Focus/10', val: Math.min(100, Math.max(25, avgRating ? Math.round(avgRating * 10) : 70)) },
    { label: 'Engagement', val: Math.min(100, Math.max(30, Math.round(Math.min(1, (xp || 50) / 500) * 100))) },
  ]
  const cx = 110, cy = 96, R = 64
  const poly = dims.map((d, i) => {
    const ang = -Math.PI / 2 + (i * Math.PI * 2) / dims.length
    const r = (d.val / 100) * R
    return `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`
  }).join(' ')

  return (
    <section className="pt-card" aria-label="Strength balance">
      <p className="vp-kicker" style={{ marginBottom: '0.2rem' }}>Holistic Balance Radar</p>
      <h2 className="vp-h2" style={{ marginBottom: '0.35rem' }}>5-Pillar <em>Growth</em></h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' }}>
        <svg viewBox="0 0 220 192" style={{ width: '100%', maxWidth: '215px', height: 'auto' }}>
          {[0.35, 0.65, 1].map((scale) => {
            const ring = dims.map((_, i) => {
              const ang = -Math.PI / 2 + (i * Math.PI * 2) / dims.length
              return `${(cx + Math.cos(ang) * R * scale).toFixed(1)},${(cy + Math.sin(ang) * R * scale).toFixed(1)}`
            }).join(' ')
            return <polygon key={scale} points={ring} fill="none" stroke="rgba(226,236,248,0.14)" strokeWidth="1" />
          })}
          <polygon points={poly} fill="rgba(229,193,88,0.28)" stroke="#FAE6A2" strokeWidth="2.2" />
          {dims.map((d, i) => {
            const ang = -Math.PI / 2 + (i * Math.PI * 2) / dims.length
            const lx = cx + Math.cos(ang) * (R + 20)
            const ly = cy + Math.sin(ang) * (R + 16)
            return (
              <text key={d.label} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fill="#E2ECF8" fontSize="9.5" fontWeight="700">
                {d.label}
              </text>
            )
          })}
        </svg>
        <div style={{ flex: '1 1 130px', display: 'grid', gap: '0.35rem', fontSize: '0.76rem' }}>
          {dims.map((d) => (
            <div key={d.label} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--bone-dim)' }}>
              <span>{d.label}</span>
              <b style={{ color: 'var(--accent-light)' }}>{d.val}%</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function GuardianBridge({ studentId, studentName, parent, feeBalance = 0 }) {
  const [absReason, setAbsReason] = useState('')
  const [payAmt, setPayAmt] = useState(feeBalance > 0 ? String(feeBalance) : '')
  const [payRef, setPayRef] = useState('')
  const [busy, setBusy] = useState(false)

  const sendAbsence = async (e) => {
    e.preventDefault()
    if (!absReason.trim()) return toast.error('Enter timing / absence message')
    setBusy(true)
    try {
      await addDoc(collection(db, 'students', studentId, 'absences'), {
        studentName,
        reason: absReason.trim(),
        fromRole: parent ? 'parent' : 'student',
        status: 'pending',
        createdAt: new Date().toISOString(),
      })
      sfxChime()
      setAbsReason('')
      toast.success('Desk notified! Surinder Sir will see this right away ✓')
    } catch {
      toast.error('Could not send message right now')
    } finally {
      setBusy(false)
    }
  }

  const submitPaymentClaim = async (e) => {
    e.preventDefault()
    const amt = Number(payAmt)
    if (!Number.isFinite(amt) || amt <= 0) return toast.error('Enter valid fee amount')
    setBusy(true)
    try {
      await addDoc(collection(db, 'students', studentId, 'payments'), {
        studentName,
        amount: amt,
        note: payRef.trim() || 'Submitted via Parent Portal',
        status: 'pending',
        createdAt: new Date().toISOString(),
      })
      sfxChime()
      setPayRef('')
      toast.success('Receipt submitted to Admin Wealth Desk for approval ✓')
    } catch {
      toast.error('Could not submit fee receipt')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="pt-card" style={{ display: 'grid', gap: '0.85rem' }} aria-label="Desk communication">
      <div>
        <p className="vp-kicker" style={{ marginBottom: '0.2rem' }}>Direct Two-Way Desk Link</p>
        <h2 className="vp-h2" style={{ marginBottom: 0 }}>Notify Desk · <em>1 Tap</em></h2>
      </div>

      <form onSubmit={sendAbsence} style={{ display: 'grid', gap: '0.45rem' }}>
        <input
          value={absReason}
          onChange={(e) => setAbsReason(e.target.value)}
          placeholder="Running 15 min late / leave today? Type note for Surinder Sir…"
          className="pt-search-bar"
        />
        <button type="submit" disabled={busy} className="vp-btn vp-btn--wide">
          {busy ? 'Sending…' : '📩 Notify Institute Desk (Late / Leave)'}
        </button>
      </form>

      <form onSubmit={submitPaymentClaim} style={{ display: 'grid', gap: '0.45rem', paddingTop: '0.6rem', borderTop: '1px solid var(--hairline)' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-light)' }}>
          Log Fee Payment for Receipt Verification
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '0.45rem' }}>
          <input
            type="number"
            min="1"
            value={payAmt}
            onChange={(e) => setPayAmt(e.target.value)}
            placeholder="₹ Amount"
            className="pt-search-bar"
          />
          <input
            value={payRef}
            onChange={(e) => setPayRef(e.target.value)}
            placeholder="UPI Ref / Cash Date"
            className="pt-search-bar"
          />
        </div>
        <button type="submit" disabled={busy} className="vp-btn vp-btn--gold vp-btn--wide">
          {busy ? 'Submitting…' : '💳 Submit Payment Claim'}
        </button>
      </form>
    </section>
  )
}

export function InstituteNotices({ notices = [] }) {
  if (!notices.length) return null
  return (
    <section
      className="rounded-2xl p-3.5 sm:p-4 space-y-2"
      style={{ background: 'rgba(250, 204, 21, 0.1)', border: '1px solid rgba(250, 204, 21, 0.36)' }}
      aria-label="Institute announcements"
    >
      <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FDE047' }}>
        📢 Institute Bulletin · From Surinder Sir
      </div>
      {notices.slice(0, 3).map((n) => (
        <div key={n.id} style={{ fontSize: '0.88rem', color: 'var(--bone)', lineHeight: 1.4 }}>
          <b style={{ color: '#FEF08A' }}>{n.title || 'Notice'}:</b> {n.body || n.text}
        </div>
      ))}
    </section>
  )
}
