'use client'

import { useEffect, useState } from 'react'
import { sfxBanana, sfxBoing, sfxPop, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── SURINDER SIR'S TRIG & RIGHT-TRIANGLE PLAYGROUND ───
   Interactive triangle corner switcher (Stand at ∠A vs ∠C) proving why P & B swap,
   classic 7·24·25 Board Triplet explorer + 45s Trig Speed Challenge! */

const TRIPLETS = [
  { id: '7-24-25', label: '7 · 24 · 25 (Reel Special!)', a: 7, b: 24, h: 25 },
  { id: '3-4-5',   label: '3 · 4 · 5 (Classic)',         a: 3, b: 4,  h: 5 },
  { id: '5-12-13', label: '5 · 12 · 13 (Board Fav)',     a: 5, b: 12, h: 13 },
  { id: '8-15-17', label: '8 · 15 · 17 (15 cot A = 8)',  a: 8, b: 15, h: 17 },
]

const QUIZ_BANK = [
  {
    q: 'Right ΔABC has ∠B = 90°, AB = 24, BC = 7, AC = 25. Stand at ∠A → sin A equals:',
    opts: ['24 / 25', '7 / 25 (Opposite BC / H)', '7 / 24'],
    a: 1,
    why: 'Standing at ∠A, opposite side P = BC = 7 and H = AC = 25 ⇒ sin A = 7/25!',
  },
  {
    q: 'SAME ΔABC (∠B = 90°, AB = 24, BC = 7, AC = 25) — now walk to Corner ∠C! Find sin C:',
    opts: ['7 / 25', '24 / 25 (Opposite becomes AB = 24!)', '25 / 24'],
    a: 1,
    why: 'Switching eye from ∠A → ∠C flips Perpendicular to opposite side AB = 24!',
  },
  {
    q: 'If 15 cot A = 8 (spot the 8-15-17 team!), find sin A cleanly:',
    opts: ['8 / 17', '15 / 17 (P = 15, B = 8 ⇒ H = 17!)', '17 / 15'],
    a: 1,
    why: 'cot A = B/P = 8/15 ⇒ H = √(8²+15²) = 17 ⇒ sin A = P/H = 15/17!',
  },
  {
    q: 'From top of a 12 m tower, shadow on flat ground is 12 m too! Sun Elevation Angle θ is:',
    opts: ['30°', '45° (Since tanθ = 12/12 = 1!)', '60°'],
    a: 1,
    why: '45° right triangle ALWAYS makes Perpendicular Height = Base Shadow!',
  },
  {
    q: 'Evaluate fast: (sec² 38° − tan² 38°) + (sin² 27° + cos² 27°) =',
    opts: ['0', '2 (= 1 + 1!)', '1'],
    a: 1,
    why: 'Both Pythagorean identities equal 1 for EVERY angle θ ⇒ 1 + 1 = 2!',
  },
]

export default function TrigPlaygroundGame({ onEarnXp }) {
  const [mode, setMode] = useState('explore') // 'explore' | 'rush'
  const [tripIdx, setTripIdx] = useState(0)
  const [corner, setCorner] = useState('A') // 'A' | 'C'
  const [heightM, setHeightM] = useState(10)

  const [qIdx, setQIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [streak, setStreak] = useState(0)
  const [timer, setTimer] = useState(45)
  const [running, setRunning] = useState(false)

  const tr = TRIPLETS[tripIdx]
  // Standard geometry: ∠B at bottom-right (90°), A at bottom-left, C at top-right.
  // Vertical BC = tr.a, Horizontal AB = tr.b, Slant AC = tr.h.
  const P = corner === 'A' ? tr.a : tr.b
  const B = corner === 'A' ? tr.b : tr.a
  const H = tr.h

  const angleDeg = Math.round((Math.atan2(P, B) * 180) / Math.PI)

  useEffect(() => {
    if (!running || mode !== 'rush') return
    if (timer <= 0) {
      setRunning(false)
      return
    }
    const id = setTimeout(() => setTimer((t) => t - 1), 1000)
    return () => clearTimeout(id)
  }, [running, timer, mode])

  const startRush = () => {
    sfxBoing()
    setRunning(true)
    setTimer(45)
    setStreak(0)
    setQIdx(0)
    setPicked(null)
  }

  const answerRush = (oi) => {
    if (picked !== null) return
    setPicked(oi)
    const cur = QUIZ_BANK[qIdx]
    if (oi === cur.a) {
      sfxBanana()
      setStreak((s) => s + 1)
      onEarnXp?.(15, `Trig Speed: ${tr.id}`)
    } else {
      sfxSplatter()
      setStreak(0)
    }
  }

  const nextRush = () => {
    sfxPop()
    setPicked(null)
    setQIdx((i) => (i + 1) % QUIZ_BANK.length)
  }

  // Dynamic SVG triangle scaled neatly inside 360x210
  const maxDim = Math.max(tr.a, tr.b)
  const bw = Math.max(95, Math.round((tr.b / maxDim) * 210))
  const bh = Math.max(70, Math.round((tr.a / maxDim) * 135))
  const Bx = 285
  const By = 175
  const Ax = Bx - bw
  const Ay = By
  const Cx = Bx
  const Cy = By - bh

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { sfxBoing(); setMode('explore') }}
            className={`pt-pill ${mode === 'explore' ? 'is-on' : ''}`}
          >
            📐 Interactive Triangle Lab
          </button>
          <button
            type="button"
            onClick={() => { sfxBoing(); setMode('rush') }}
            className={`pt-pill ${mode === 'rush' ? 'is-on' : ''}`}
          >
            ⚡ Surinder Sir 45s Triplet Rush
          </button>
        </div>
        {streak > 0 && <ComicBurst word={`🎯 ${streak} STREAK!`} tone="cake" />}
      </div>

      {mode === 'explore' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          {/* Interactive Triangle Diagram */}
          <div className="rounded-2xl p-3 bg-[#060E1B] border border-amber-400/35 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {TRIPLETS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { sfxPop(); setTripIdx(i) }}
                  className={`pt-pill ${tripIdx === i ? 'is-on' : ''}`}
                  style={{ fontSize: '0.72rem' }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 340 205" className="w-full h-auto block">
              {/* Right Angle Marker at B */}
              <rect x={Bx - 16} y={By - 16} width="16" height="16" fill="none" stroke="#E5C158" strokeWidth="2" />

              {/* Hypotenuse AC (Always Gold) */}
              <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
              {/* Vertical BC */}
              <line x1={Bx} y1={By} x2={Cx} y2={Cy} stroke={corner === 'A' ? '#38BDF8' : '#4ADE80'} strokeWidth="4.5" strokeLinecap="round" />
              {/* Horizontal AB */}
              <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={corner === 'A' ? '#4ADE80' : '#38BDF8'} strokeWidth="4.5" strokeLinecap="round" />

              {/* Active Corner Halo */}
              <circle cx={corner === 'A' ? Ax : Cx} cy={corner === 'A' ? Ay : Cy} r="13" fill="rgba(251, 113, 133, 0.35)" stroke="#FB7185" strokeWidth="2.5" />

              {/* Labels */}
              <text x={Ax - 18} y={Ay + 6} fill="#FB7185" fontSize="14" fontWeight="800">A</text>
              <text x={Bx + 8} y={By + 8} fill="#E2ECF8" fontSize="14" fontWeight="800">B (90°)</text>
              <text x={Cx + 8} y={Cy + 4} fill="#FB7185" fontSize="14" fontWeight="800">C</text>

              {/* Dynamic Side Callouts */}
              <text x={(Ax + Cx) / 2 - 44} y={(Ay + Cy) / 2 - 6} fill="#FDE047" fontSize="13" fontWeight="800">
                H = {H}
              </text>
              <text x={Bx + 10} y={(By + Cy) / 2 + 4} fill={corner === 'A' ? '#38BDF8' : '#4ADE80'} fontSize="13" fontWeight="800">
                {corner === 'A' ? `P = ${tr.a}` : `B = ${tr.a}`}
              </text>
              <text x={(Ax + Bx) / 2 - 22} y={By + 18} fill={corner === 'A' ? '#4ADE80' : '#38BDF8'} fontSize="13" fontWeight="800">
                {corner === 'A' ? `B = ${tr.b}` : `P = ${tr.b}`}
              </text>
            </svg>

            <div className="flex flex-wrap gap-2 items-center justify-between pt-1">
              <span className="text-xs font-bold text-gray-300">Walk Observer Corner:</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => { sfxBoing(); setCorner('A') }}
                  className={`pt-pill ${corner === 'A' ? 'is-on' : ''}`}
                >
                  Stand at ∠A ({angleDeg}°)
                </button>
                <button
                  type="button"
                  onClick={() => { sfxBoing(); setCorner('C') }}
                  className={`pt-pill ${corner === 'C' ? 'is-on' : ''}`}
                >
                  Stand at ∠C ({angleDeg}°)
                </button>
              </div>
            </div>
          </div>

          {/* Live Readout Tiles */}
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl p-3 bg-sky-500/15 border border-sky-400/40 text-center">
                <div className="text-[11px] font-bold uppercase text-sky-300">sin {corner} = P/H</div>
                <div className="text-lg font-black text-white mt-0.5">{P} / {H}</div>
              </div>
              <div className="rounded-xl p-3 bg-emerald-500/15 border border-emerald-400/40 text-center">
                <div className="text-[11px] font-bold uppercase text-emerald-300">cos {corner} = B/H</div>
                <div className="text-lg font-black text-white mt-0.5">{B} / {H}</div>
              </div>
              <div className="rounded-xl p-3 bg-amber-500/15 border border-amber-400/40 text-center">
                <div className="text-[11px] font-bold uppercase text-amber-300">tan {corner} = P/B</div>
                <div className="text-lg font-black text-white mt-0.5">{P} / {B}</div>
              </div>
            </div>

            <div className="rounded-xl p-3.5 bg-white/5 border border-white/15 space-y-2">
              <div className="flex justify-between text-xs font-bold text-amber-200">
                <span>🗼 Height &amp; Shadow Scale (Base Shadow): {heightM} m</span>
                <span>Tower Height P = {(heightM * (P / B)).toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="4"
                max="30"
                value={heightM}
                onChange={(e) => setHeightM(Number(e.target.value))}
                className="w-full accent-amber-400"
                aria-label="Ground base shadow distance in metres"
              />
              <p className="text-xs text-gray-300 m-0">
                Verify Pythagoras Proof: <strong className="text-amber-300">{P}² + {B}² = {P * P} + {B * B} = {H * H} = {H}²</strong> · Thus sin²{corner} + cos²{corner} = {(P * P + B * B)} / {H * H} = <strong className="text-emerald-300">1 Always!</strong>
              </p>
            </div>

            <LabBuddy
              mood="phys"
              size={48}
              line={corner === 'A'
                ? `Watching from ∠A! Opposite wall is ${tr.a} so sin A = ${P}/${H} and cos A = ${B}/${H}. Tap "Stand at ∠C" to watch P and B flip cleanly!`
                : `Jumped to ∠C! Now the opposite floor is ${tr.b}, turning cos A into sin C = ${P}/${H}! Zero memorising errors!`}
            />
          </div>
        </div>
      ) : (
        <div className="rounded-2xl p-4 bg-[#060E1B] border border-amber-400/35 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              ⏱ Timer: {timer}s · Question {qIdx + 1} / {QUIZ_BANK.length}
            </span>
            <button type="button" onClick={startRush} className="pt-cozy-btn-gold" style={{ fontSize: '0.74rem', padding: '0.38rem 0.8rem' }}>
              {running ? '↻ Restart 45s Rush' : '▶ Start 45s Trig Rush!'}
            </button>
          </div>

          {(() => {
            const cur = QUIZ_BANK[qIdx]
            return (
              <div className="space-y-3">
                <p className="text-base sm:text-lg font-semibold text-white m-0">{cur.q}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {cur.opts.map((opt, oi) => {
                    const isPicked = picked === oi
                    const isRight = oi === cur.a
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => answerRush(oi)}
                        className="p-3 rounded-xl text-left text-xs sm:text-sm font-bold cursor-pointer border transition"
                        style={{
                          background: picked === null
                            ? 'rgba(255,255,255,0.06)'
                            : isRight
                              ? 'rgba(22,163,74,0.28)'
                              : isPicked
                                ? 'rgba(220,38,38,0.28)'
                                : 'rgba(255,255,255,0.04)',
                          borderColor: picked === null ? 'rgba(255,255,255,0.18)' : isRight ? '#4ADE80' : isPicked ? '#F87171' : 'rgba(255,255,255,0.1)',
                          color: '#F8FAFC',
                        }}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
                {picked !== null && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-xs text-emerald-300 font-medium">{cur.why}</span>
                    <button type="button" onClick={nextRush} className="pt-cozy-btn-ink" style={{ fontSize: '0.75rem' }}>
                      Next Triplet →
                    </button>
                  </div>
                )}
              </div>
            )
          })()}
        </div>
      )}
    </div>
  )
}
