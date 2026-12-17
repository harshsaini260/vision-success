'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'

/* ─── INTRODUCING THE 2026 VISION PASS & SURINDER SIR HANDWRITING SYSTEM ───
   Showcases Vision Success's 80s 4K launch film alongside the three pillars
   built for students and parents: Jarvis QR Desk Scan, Parent Live Cockpit,
   and authentic Class 10–12 notes rendered in Surinder Sir's own handwriting font. */

const SPECIMEN_SAMPLES = [
  {
    id: 'inv',
    badge: 'Class 12 · Inverse Trig',
    line: 'Q. Find cos⁻¹(cos 13π/6)  =  cos⁻¹(cos(2π + π/6))  =  π/6   [Range: 0 to π!]',
  },
  {
    id: 'trig',
    badge: 'Class 10 · Triplet Shortcut',
    line: 'Triplet 7–24–25:  H = 25   ⇒   sin A = P/H = 7/25,   cos A = B/H = 24/25 ✓',
  },
  {
    id: 'org',
    badge: 'Organic · Metro Highway',
    line: 'R−OH —(SOCl₂)→ R−Cl —(alc. KCN, +1C!)→ R−CN —(H₂/Ni)→ R−CH₂NH₂',
  },
]

const SPECIMEN_INKS = [
  { id: 'blue', label: 'Fountain Blue', color: '#1B3B82' },
  { id: 'crimson', label: 'Examiner Red', color: '#8E2424' },
  { id: 'graphite', label: 'Charcoal Jet', color: '#1F2937' },
]

export default function SystemShowcase() {
  const vidRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [sampleIdx, setSampleIdx] = useState(0)
  const [inkIdx, setInkIdx] = useState(0)

  const activeSample = SPECIMEN_SAMPLES[sampleIdx]
  const activeInk = SPECIMEN_INKS[inkIdx]

  const togglePlay = () => {
    const v = vidRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const toggleMute = (e) => {
    e.stopPropagation()
    const v = vidRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <section
      id="new-system"
      aria-labelledby="sys-head"
      className="section-padding relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 22% 20%, rgba(var(--accent-rgb),0.09), transparent 45%), linear-gradient(180deg, var(--ink) 0%, var(--ink-3) 100%)',
        borderTop: '1px solid rgba(var(--accent-rgb),0.14)',
        borderBottom: '1px solid rgba(var(--accent-rgb),0.14)',
      }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: 9:16 Cinema Portrait Reel */}
        <div className="lg:col-span-5 flex justify-center">
          <div
            className="relative w-full max-w-[330px] sm:max-w-[350px] rounded-[26px] overflow-hidden cursor-pointer group"
            style={{
              aspectRatio: '9 / 16',
              background: '#050B16',
              border: '1.5px solid rgba(var(--accent-rgb),0.45)',
              boxShadow: '0 30px 70px -20px rgba(0,0,0,0.85), 0 0 36px rgba(var(--accent-rgb),0.14)',
            }}
            onClick={togglePlay}
          >
            <video
              ref={vidRef}
              poster="/video/new-system-poster.jpg"
              playsInline
              preload="metadata"
              muted={muted}
              controls={playing}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              className="w-full h-full object-cover block"
            >
              <source src="/video/new-system-720.mp4" type="video/mp4" />
              <source src="/video/new-system-540.mp4" type="video/mp4" />
            </video>

            {/* Minimalist Play Trigger Overlay (keeps baked-in video captions 100% unobstructed) */}
            {!playing && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center p-4 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(6,14,27,0.34), rgba(6,14,27,0.12) 60%, rgba(6,14,27,0.45) 100%)',
                }}
              >
                <span
                  className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: 'linear-gradient(145deg, var(--accent-light), var(--accent))',
                    color: '#07101F',
                    boxShadow: '0 10px 30px rgba(var(--accent-rgb),0.5)',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-white bg-black/75 px-3.5 py-1.5 rounded-full border border-white/20">
                  ▶ Watch Reel · 01:20
                </span>
              </div>
            )}

            {playing && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute video' : 'Mute video'}
                className="absolute top-3 right-3 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-black/75 text-white border border-white/20"
              >
                {muted ? '🔇 Unmute' : '🔊 Sound On'}
              </button>
            )}
          </div>
        </div>

        {/* Right: Feature Breakdown + Live Surinder Sir Font Specimen */}
        <div className="lg:col-span-7 space-y-5 text-left min-w-0">
          <div>
            <span className="section-tag mb-3 inline-block">⚡ New System Live · Vision Pass 2.0</span>
            <h2
              id="sys-head"
              className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-[1.08]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Jarvis at the door.{' '}
              <span className="text-gold-shimmer">Peace of mind at home.</span>
            </h2>
            <p className="text-sm sm:text-base mt-3 leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
              No vague attendance registers and no last-minute surprises before board exams. Every
              check-in, individual class timing, 1–10 daily score, and handwritten chapter note lives
              together in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="glass-card glass-card-hover rounded-2xl p-4 space-y-1.5 transition-all duration-300">
              <div className="text-xl">🎯</div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Jarvis QR Desk Scan
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                Instant IN/OUT scan pops up student vitals, logs today&apos;s classes &amp; time slots, and rates focus 1–10.
              </p>
            </div>
            <div className="glass-card glass-card-hover rounded-2xl p-4 space-y-1.5 transition-all duration-300">
              <div className="text-xl">📊</div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Parent Live Cockpit
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                Parents see exact arrival/departure times, today&apos;s 1–10 score ring, mocks &amp; Wallet cards.
              </p>
            </div>
            <div className="glass-card glass-card-hover rounded-2xl p-4 space-y-1.5 transition-all duration-300">
              <div className="text-xl">✍</div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Surinder Sir’s Pen Engine
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                Class 10–12 PCM &amp; PCB revision notebooks written directly in Surinder Sir&apos;s own vectorized pen font.
              </p>
            </div>
          </div>

          {/* Genuine Interactive Surinder Sir Handwriting Specimen Slip */}
          <div
            className="rounded-2xl p-4 sm:p-5 pl-7 sm:pl-9 relative overflow-hidden"
            style={{
              backgroundColor: '#FDF9EC',
              backgroundImage:
                'linear-gradient(90deg, transparent 1.35rem, rgba(200,90,83,0.42) 1.35rem, rgba(200,90,83,0.42) 1.42rem, transparent 1.42rem, transparent 1.54rem, rgba(200,90,83,0.32) 1.54rem, rgba(200,90,83,0.32) 1.60rem, transparent 1.60rem), repeating-linear-gradient(180deg, transparent 0, transparent 31px, rgba(27,59,130,0.10) 31px, rgba(27,59,130,0.10) 32px)',
              border: '1px solid #E2D5B5',
              boxShadow: '0 20px 44px -18px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.8)',
              color: activeInk.color,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: '#B8322E', fontFamily: 'var(--font-ui)' }}>
                ✍ Live Specimen · Surinder Sir’s Handwriting Font ({activeSample.badge})
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Choose specimen and pen ink">
                {SPECIMEN_SAMPLES.map((sp, idx) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSampleIdx(idx)}
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors"
                    style={{
                      fontFamily: 'var(--font-ui)',
                      background: idx === sampleIdx ? '#1B3B82' : 'rgba(27,59,130,0.10)',
                      color: idx === sampleIdx ? '#FDF9EC' : '#1B3B82',
                    }}
                  >
                    #{idx + 1}
                  </button>
                ))}
                <span className="mx-0.5 text-xs opacity-30" aria-hidden>|</span>
                {SPECIMEN_INKS.map((ink, idx) => (
                  <button
                    key={ink.id}
                    type="button"
                    onClick={() => setInkIdx(idx)}
                    aria-label={ink.label}
                    title={ink.label}
                    className="w-4 h-4 rounded-full cursor-pointer transition-transform"
                    style={{
                      background: ink.color,
                      transform: idx === inkIdx ? 'scale(1.2)' : 'scale(0.95)',
                      boxShadow: idx === inkIdx ? '0 0 0 2px #FDF9EC, 0 0 0 3.5px #D97706' : 'none',
                    }}
                  />
                ))}
              </div>
            </div>
            <p
              className="text-xl sm:text-2xl leading-[32px] m-0 transition-colors duration-200"
              style={{ fontFamily: 'var(--font-pen)', letterSpacing: '0.015em', color: activeInk.color }}
            >
              {activeSample.line}
            </p>
            <div className="mt-2 pt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#1B3B82]/20">
              <span className="text-[11px] font-semibold" style={{ color: '#4A5568', fontFamily: 'var(--font-ui)' }}>
                Class 10–12 PCMB · 50 Scholar Chapters, Organic Superhighway &amp; 10-Yr Solved PYQs
              </span>
              <span className="text-sm" style={{ fontFamily: 'var(--font-pen)', color: '#B8322E' }}>
                — Surinder Sir (NIT Hamirpur)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/notes"
              className="btn-gold inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold"
            >
              ✨ Peek Notes &amp; Organic Map →
            </Link>
            <Link
              href="/playground"
              className="btn-ghost inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
              style={{ borderColor: 'rgba(250,204,21,0.45)', color: '#FEF08A' }}
            >
              🧪 12 Science &amp; Organic Labs
            </Link>
            <Link
              href="/portal"
              className="btn-ghost inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            >
              👨‍👩‍👦 Student / Parent Login →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
