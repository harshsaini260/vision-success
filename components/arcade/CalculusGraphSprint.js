'use client'

import { useMemo, useState } from 'react'
import { sfxBanana, sfxBoing, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── MATHS GRAPH & CALCULUS HUNTER ───
   Plots crisp live coordinate curves (sin, x², |x|, eˣ, ln x, semicircle, cubic)
   and quizzes Class 10–12 + NDA/JEE students on Derivatives, Definite Integrals,
   Maxima/Minima & Principal Domains with combo streak points! */

const GRAPH_CHALLENGES = [
  {
    id: 'parabola',
    label: 'y = x² − 4',
    fn: (x) => x * x - 4,
    xMin: -3.2,
    xMax: 3.2,
    yMin: -5,
    yMax: 5,
    q: 'At the bottom vertex (0, −4) of y = x² − 4, what are dy/dx and d²y/dx²?',
    opts: ['dy/dx = 0, d²y/dx² = +2 (Local Min!)', 'dy/dx = −4, d²y/dx² = −2', 'Undefined corner'],
    a: 0,
    why: 'dy/dx = 2x = 0 at x=0 and d²y/dx² = +2 > 0 confirms a smooth Local Minimum!',
  },
  {
    id: 'absx',
    label: 'y = |x|',
    fn: (x) => Math.abs(x),
    xMin: -4,
    xMax: 4,
    yMin: -1,
    yMax: 4.5,
    q: 'At the sharp origin (0, 0), f(x) = |x| is:',
    opts: ['Both Continuous & Differentiable', 'Continuous, EXCEPT NOT Differentiable (LHD = −1 ≠ RHD = +1!)', 'Discontinuous jump'],
    a: 1,
    why: 'Sharp V-corner means Left Slope −1 ≠ Right Slope +1 → continuous yet non-differentiable!',
  },
  {
    id: 'sinx',
    label: 'y = sin x',
    fn: (x) => Math.sin(x),
    xMin: -3.5,
    xMax: 3.5,
    yMin: -1.6,
    yMax: 1.6,
    q: 'Principal Value Range restricting sin x to become bijective for sin⁻¹(x):',
    opts: ['[0, π]', '[−π/2, π/2]', '(0, π)'],
    a: 1,
    why: 'On [−π/2, π/2], sin x runs strictly Increasing covering [−1, +1] cleanly once!',
  },
  {
    id: 'exp',
    label: 'y = eˣ',
    fn: (x) => Math.exp(x),
    xMin: -2.5,
    xMax: 2.0,
    yMin: -1,
    yMax: 6.5,
    q: 'Evaluate ∫ eˣ [sin x + cos x] dx cleanly using eˣ[f(x) + f′(x)] shortcut:',
    opts: ['eˣ cos x + C', 'eˣ sin x + C', 'e²ˣ + C'],
    a: 1,
    why: 'Here f(x) = sin x and f′(x) = cos x, so integral snaps straight to eˣ sin x + C!',
  },
  {
    id: 'semicircle',
    label: 'y = √(9 − x²)',
    fn: (x) => (Math.abs(x) <= 3 ? Math.sqrt(Math.max(0, 9 - x * x)) : null),
    xMin: -3.6,
    xMax: 3.6,
    yMin: -0.6,
    yMax: 3.8,
    q: 'Area under y = √(9 − x²) from x = −3 to x = +3 equals:',
    opts: ['9π', '9π / 2 (Upper Semicircle!)', '6π'],
    a: 1,
    why: 'x² + y² = 3² circle has total area 9π; positive square root covers upper semicircle = 9π/2!',
  },
  {
    id: 'odd',
    label: 'y = x³ sin⁴x (Odd Curve)',
    fn: (x) => (x * x * x * Math.pow(Math.sin(x), 4)) / 4,
    xMin: -2.4,
    xMax: 2.4,
    yMin: -3.2,
    yMax: 3.2,
    q: 'Because f(−x) = −f(x) (Odd Symmetry), ∫₋₂² (x³ sin⁴x + 5x) dx equals:',
    opts: ['20', '0 (Zero in 1 Second!)', '−16'],
    a: 1,
    why: 'Area left of Y-axis cancels equal positive area right of Y-axis identically to ZERO!',
  },
]

export default function CalculusGraphSprint({ onEarnXp }) {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [streak, setStreak] = useState(0)

  const cur = GRAPH_CHALLENGES[idx]

  const polyPoints = useMemo(() => {
    const W = 460
    const H = 190
    const pts = []
    const steps = 110
    for (let i = 0; i <= steps; i++) {
      const x = cur.xMin + (i / steps) * (cur.xMax - cur.xMin)
      const y = cur.fn(x)
      if (y === null || Number.isNaN(y)) continue
      const sx = 24 + ((x - cur.xMin) / (cur.xMax - cur.xMin)) * (W - 48)
      const clampedY = Math.max(cur.yMin, Math.min(cur.yMax, y))
      const sy = H - 20 - ((clampedY - cur.yMin) / (cur.yMax - cur.yMin)) * (H - 36)
      pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`)
    }
    return pts.join(' ')
  }, [cur])

  const zeroX = 24 + ((0 - cur.xMin) / (cur.xMax - cur.xMin)) * (460 - 48)
  const zeroY = 190 - 20 - ((0 - cur.yMin) / (cur.yMax - cur.yMin)) * (190 - 36)

  const answer = (oi) => {
    setPicked(oi)
    if (oi === cur.a) {
      sfxBanana()
      const ns = streak + 1
      setStreak(ns)
      onEarnXp?.(15, `Maths Graph Sprint: ${cur.label}`)
    } else {
      sfxSplatter()
      setStreak(0)
    }
  }

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="banana"
          size={62}
          line={`Spot the live Maths graph (${cur.label}) — earn Vision XP!`}
        />
        <ComicBurst word={`📐 Streak ×${streak}`} tone="banana" />
      </div>

      {/* Curve Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {GRAPH_CHALLENGES.map((g, gi) => (
          <button
            key={g.id}
            type="button"
            onClick={() => { sfxBoing(); setIdx(gi); setPicked(null) }}
            className={`pt-pill ${gi === idx ? 'is-on' : ''}`}
            style={{ fontSize: '0.74rem' }}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Live Coordinate SVG Plot */}
      <div className="rounded-2xl bg-[#050C18] border border-amber-400/35 p-3">
        <svg viewBox="0 0 460 190" className="w-full h-auto block" role="img" aria-label={`Graph plot of ${cur.label}`}>
          <line x1="16" y1={zeroY} x2="444" y2={zeroY} stroke="rgba(148,163,184,0.42)" strokeWidth="1.5" />
          <line x1={zeroX} y1="12" x2={zeroX} y2="178" stroke="rgba(148,163,184,0.42)" strokeWidth="1.5" />
          <text x="424" y={zeroY - 6} fontSize="10" fill="#94A3B8">X</text>
          <text x={zeroX + 6} y="22" fontSize="10" fill="#94A3B8">Y</text>
          <polyline fill="none" stroke="#FACC15" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" points={polyPoints} />
          <text x="24" y="24" fontSize="13" fill="#7DD3FC" fontWeight="800">{cur.label}</text>
        </svg>
      </div>

      <div className="rounded-2xl p-4 bg-black/40 border border-white/15 space-y-3">
        <h4 className="text-base font-bold text-white m-0">{cur.q}</h4>
        <div className="grid grid-cols-1 gap-2">
          {cur.opts.map((opt, oi) => {
            const isSel = picked === oi
            const isOk = oi === cur.a
            return (
              <button
                key={opt}
                type="button"
                onClick={() => answer(oi)}
                className="text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
                style={{
                  background: isSel ? (isOk ? '#15803D' : '#B91C1C') : 'rgba(17,35,64,0.9)',
                  border: '1.5px solid rgba(250,204,21,0.34)',
                  color: '#F8FAFC',
                }}
              >
                {opt}
              </button>
            )
          })}
        </div>
        {picked !== null && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/10 text-xs font-semibold text-amber-200">
            <span>{picked === cur.a ? `✓ Nailed it! ${cur.why}` : `Hint: ${cur.why}`}</span>
            <button
              type="button"
              onClick={() => { sfxBoing(); setIdx((i) => (i + 1) % GRAPH_CHALLENGES.length); setPicked(null) }}
              className="px-3 py-1.5 rounded-lg bg-[#FACC15] text-[#422006] font-black cursor-pointer"
            >
              Next Curve →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
