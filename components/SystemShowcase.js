'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'

/* ─── INTRODUCING THE 2026 VISION PASS & HANDWRITING SYSTEM ───
   Showcases Harsh Saini's 80s 4K system launch film alongside the three pillars
   built for students and parents: Jarvis QR Desk Scan, WAO Parent Cockpit,
   and authentic Class 10–12 notes rendered in Harsh Saini's own handwriting font. */

export default function SystemShowcase() {
  const vidRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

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

        {/* Right: Feature Breakdown + Live Harsh Saini Font Specimen */}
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
            <div className="glass-card rounded-2xl p-4 space-y-1.5">
              <div className="text-xl">🎯</div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Jarvis QR Desk Scan
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                Instant IN/OUT scan pops up student vitals, logs today&apos;s classes &amp; time slots, and rates focus 1–10.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-4 space-y-1.5">
              <div className="text-xl">📊</div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Parent Live Cockpit
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                Parents see exact arrival/departure times, today&apos;s 1–10 score ring, mocks &amp; Wallet cards.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-4 space-y-1.5">
              <div className="text-xl">✍</div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Real Handwriting Engine
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                Class 10–12 PCM &amp; PCB revision notebooks compiled directly from Harsh Saini&apos;s own pen font.
              </p>
            </div>
          </div>

          {/* Genuine Harsh Saini Handwriting Specimen Slip */}
          <div
            className="rounded-2xl p-4 sm:p-5 relative overflow-hidden"
            style={{
              backgroundColor: '#FDF9EC',
              backgroundImage: 'repeating-linear-gradient(180deg, transparent 0, transparent 31px, rgba(27,59,130,0.11) 31px, rgba(27,59,130,0.11) 32px)',
              border: '1px solid #E2D5B5',
              borderLeft: '4px solid #B8322E',
              color: '#1B3B82',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: '#B8322E', fontFamily: 'var(--font-ui)' }}>
                ✍ Sample Written in Harsh Saini’s Custom Font
              </span>
              <span className="text-[11px] font-semibold" style={{ color: '#4A5568', fontFamily: 'var(--font-ui)' }}>
                Class 10–12 PCMB · Free Peek + 48 Scholar Notes &amp; 10-Yr Board PYQs
              </span>
            </div>
            <p
              className="text-lg sm:text-xl leading-relaxed m-0"
              style={{ fontFamily: 'var(--font-pen)', letterSpacing: '0.015em', color: '#1B3B82' }}
            >
              Peek Best-Of Samplers Free — Full Notes &amp; 2016–2025 Solved Board Papers Inside Scholar Portal!
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/notes"
              className="btn-gold inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold"
            >
              ✨ Peek Notes &amp; 10-Yr PYQs →
            </Link>
            <Link
              href="/playground"
              className="btn-ghost inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
              style={{ borderColor: 'rgba(250,204,21,0.45)', color: '#FEF08A' }}
            >
              🧪 Cartoon Science Lab
            </Link>
            <Link
              href="/portal"
              className="btn-ghost inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            >
              👨‍👩‍👦 Parent / Student Portal →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
