'use client'

import { useState } from 'react'
import { sfxBanana, sfxPop, sfxSplatter, sfxStamp } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── BOARD TRAP BUSTERS · BE THE EXAMINER! ───
   Student becomes Surinder Sir grading an exam sheet snippet:
   spot the subtle 1-mark Board/JEE/NEET trap vs verified Topper statement! */

const TRAP_CASES = [
  {
    tag: 'Class 10 · Physics (Mirrors)',
    sheet: 'Student Answer: "For ANY spherical mirror, Magnification formula is m = +v / u."',
    isTrap: true,
    verdict: 'CAUGHT! Mirror magnification is m = −v/u! Only Lenses take m = +v/u!',
  },
  {
    tag: 'Class 12 · Organic (Haloalkanes)',
    sheet: 'Student Answer: "Treating CH₃Br with alcoholic KCN builds Propanenitrile CH₃CH₂CN (+1C)."',
    isTrap: false,
    verdict: 'SAFE & ACCURATE! CH₃Br + alc. KCN swaps −Br with −CN adding +1 Carbon (Propane-nitrile = Ethanenitrile CH₃CN; careful naming, reagent logic solid — only AgCN fails!).',
  },
  {
    tag: 'Class 11 · Thermo (Carnot Engine)',
    sheet: 'Student Answer: "Source at 327°C, Sink at 27°C ⇒ Efficiency η = 1 − (27 / 327) = 91.7%!"',
    isTrap: true,
    verdict: 'HUGE KELVIN TRAP! Convert to Kelvin FIRST: η = 1 − (300 / 600) = 50% (NOT 91.7%)!',
  },
  {
    tag: 'Class 12 · Electrostatics',
    sheet: 'Student Answer: "Inserting dielectric slab K while Battery stays CONNECTED multiplies Capacitor Energy to K·U₀!"',
    isTrap: false,
    verdict: '100% TOPPER FIX! With Battery plugged in, V stays glued and Q grows K× so U = ½(KC)V² shoots UP K×!',
  },
  {
    tag: 'Class 11/12 · Maths (Calculus)',
    sheet: 'Student Answer: "Since f(x) = |x| is Continuous at x = 0, it must be Differentiable at x = 0 with slope 0."',
    isTrap: true,
    verdict: 'SHARP CORNER TRAP! Left slope (−1) ≠ Right slope (+1) ⇒ |x| is Continuous YET Non-Differentiable at x = 0!',
  },
  {
    tag: 'Class 12 · Organic (Carbonyls)',
    sheet: 'Student Answer: "Benzaldehyde (Ph−CHO) gives a positive brick-red cuprous oxide precipitate with Fehling Solution."',
    isTrap: true,
    verdict: 'CLASSIC TRAP! Aromatic aldehydes (Ph−CHO) pass Tollens Silver Mirror, YET FAIL weaker Fehling Solution!',
  },
  {
    tag: 'Class 12 · Biology (Immunity)',
    sheet: 'Student Answer: "Injecting ready-made Snake Antivenom antibodies after a bite is an example of Passive Immunity."',
    isTrap: false,
    verdict: 'SPOTLESS MARK! Instant protection from pre-made external antibodies (no host memory) IS Passive Immunity!',
  },
  {
    tag: 'Class 11 · Bonding (MOT)',
    sheet: 'Student Answer: "Double-bonded O₂ molecule has all 16 electrons cleanly paired, so O₂ is Diamagnetic!"',
    isTrap: true,
    verdict: 'FAMOUS NCERT/JEE TRAP! Molecular Orbital Theory places 2 unpaired electrons inside π*2pₓ¹ = π*2pᵧ¹ making O₂ PARAMAGNETIC!',
  },
  {
    tag: 'Class 12 · Ecology (Pyramids)',
    sheet: 'Student Answer: "Unlike Biomass or Numbers, the Ecological Pyramid of Energy can NEVER invert in any ecosystem."',
    isTrap: false,
    verdict: 'EXACT FULL MARKS! Energy always flows unidirectionally ~10% up with heat loss ⇒ 100% Upright always!',
  },
]

export default function TrapBusterGame({ onEarnXp }) {
  const [idx, setIdx] = useState(0)
  const [verdict, setVerdict] = useState(null) // 'win' | 'miss' | null
  const [streak, setStreak] = useState(0)

  const cur = TRAP_CASES[idx]

  const stamp = (saysTrap) => {
    if (verdict !== null) return
    sfxStamp()
    const correct = saysTrap === cur.isTrap
    setVerdict(correct ? 'win' : 'miss')
    if (correct) {
      sfxBanana()
      setStreak((s) => s + 1)
      onEarnXp?.(16, `Trap Buster: ${cur.tag}`)
    } else {
      sfxSplatter()
      setStreak(0)
    }
  }

  const nextCase = () => {
    sfxPop()
    setVerdict(null)
    setIdx((i) => (i + 1) % TRAP_CASES.length)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
          🎯 Paper Check {idx + 1} / {TRAP_CASES.length} · Be the Board Examiner!
        </span>
        {streak > 0 && <ComicBurst word={`🔥 ${streak} CAUGHT!`} tone="cake" />}
      </div>

      {/* Ruled Notebook Exam Answer Sheet */}
      <div
        className="rounded-2xl p-5 space-y-3"
        style={{
          backgroundColor: '#FDF9EC',
          backgroundImage: 'repeating-linear-gradient(180deg, transparent 0, transparent 27px, rgba(27,59,130,0.09) 27px, rgba(27,59,130,0.09) 28px)',
          border: '2px solid #D97706',
          borderLeft: '6px solid #B8322E',
          color: '#16243E',
        }}
      >
        <div className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: '#B8322E' }}>
          📝 {cur.tag}
        </div>
        <p className="text-lg sm:text-xl m-0 leading-relaxed" style={{ fontFamily: 'var(--font-pen)', letterSpacing: '0.015em', color: '#1B3B82' }}>
          {cur.sheet}
        </p>

        {verdict && (
          <div
            className="p-3 rounded-xl text-xs sm:text-sm font-bold flex flex-wrap items-center gap-2"
            style={{
              background: verdict === 'win' ? 'rgba(21,128,61,0.14)' : 'rgba(220,38,38,0.14)',
              borderLeft: `4px solid ${verdict === 'win' ? '#15803D' : '#DC2626'}`,
              color: verdict === 'win' ? '#14532D' : '#7F1D1D',
            }}
          >
            <ComicBurst word={verdict === 'win' ? 'SHARP EYE!' : 'SLIPPED!'} tone={verdict === 'win' ? 'cake' : 'oops'} />
            <span>{cur.verdict}</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5 justify-between items-center">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={verdict !== null}
            onClick={() => stamp(true)}
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition"
            style={{ background: '#DC2626', color: '#FFFFFF', opacity: verdict ? 0.6 : 1 }}
          >
            🚨 TRAP! Catch 1-Mark Mistake
          </button>
          <button
            type="button"
            disabled={verdict !== null}
            onClick={() => stamp(false)}
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition"
            style={{ background: '#16A34A', color: '#FFFFFF', opacity: verdict ? 0.6 : 1 }}
          >
            ✓ SAFE! Award Full Marks
          </button>
        </div>

        {verdict && (
          <button type="button" onClick={nextCase} className="pt-cozy-btn-gold">
            Grade Next Sheet →
          </button>
        )}
      </div>

      <LabBuddy
        mood="chem"
        size={44}
        line="Checking someone else's answer sheet wires your brain to NEVER fall for that exact CBSE / JEE / NEET examiner trap in the hall!"
      />
    </div>
  )
}
