'use client'

import { useState } from 'react'
import { sfxBanana, sfxBoing, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── FORMULA, VSEPR & COORDINATION MEMORY DASH ───
   Pair matching game across Inorganic Shapes (VSEPR/CFT), Class 10 Salts,
   Oxidation Numbers & Key Board Constants! */

const ROUNDS = [
  {
    name: 'Round 1 · VSEPR Shapes & Hybridisation',
    pairs: [
      { id: 'sf4', left: 'SF₄ (4 Bonds + 1 LP)', right: 'See-Saw (sp³d)' },
      { id: 'xef4', left: 'XeF₄ (4 Bonds + 2 LP)', right: 'Square Planar (sp³d²)' },
      { id: 'nicn', left: '[Ni(CN)₄]²⁻ (Strong CN⁻)', right: 'dsp² · Diamagnetic' },
      { id: 'bf3', left: 'BF₃ (3 Bonds + 0 LP)', right: 'Trigonal Planar (120°)' },
    ],
  },
  {
    name: 'Round 2 · Board Salts & Everyday Formulas',
    pairs: [
      { id: 'pop', left: 'Plaster of Paris', right: 'CaSO₄ · ½ H₂O' },
      { id: 'bleach', left: 'Bleaching Powder', right: 'Ca(OCl)Cl' },
      { id: 'baking', left: 'Baking Soda', right: 'NaHCO₃' },
      { id: 'washing', left: 'Washing Soda Crystal', right: 'Na₂CO₃ · 10 H₂O' },
    ],
  },
  {
    name: 'Round 3 · Vitamins, Blood Ig & Polymer Bridges',
    pairs: [
      { id: 'iga', left: 'IgA (Colostrum Milk)', right: 'First-Line Newborn Protection' },
      { id: 'ige', left: 'IgE Antibody', right: 'Triggers Allergy Mast Histamine' },
      { id: 'vitc', left: 'Vitamin C (Ascorbic)', right: 'Water-Soluble (Scurvy Prevention)' },
      { id: 'peptide', left: '−CO−NH− Linkage', right: 'Joins Amino Acids in Proteins' },
    ],
  },
]

export default function PeriodicMatchGame({ onEarnXp }) {
  const [rIdx, setRIdx] = useState(0)
  const [selLeft, setSelLeft] = useState('')
  const [matched, setMatched] = useState([])
  const [mistakes, setMistakes] = useState(0)

  const round = ROUNDS[rIdx]
  // Deterministic shuffled right column per round
  const rights = [round.pairs[2], round.pairs[0], round.pairs[3], round.pairs[1]]
  const roundDone = matched.length === round.pairs.length

  const tapRight = (id) => {
    if (!selLeft || matched.includes(id)) return
    if (selLeft === id) {
      sfxBanana()
      const next = [...matched, id]
      setMatched(next)
      setSelLeft('')
      if (next.length === round.pairs.length) {
        onEarnXp?.(20, `Formula Match: ${round.name}`)
      }
    } else {
      sfxSplatter()
      setMistakes((m) => m + 1)
      setSelLeft('')
    }
  }

  const nextRound = (i = (rIdx + 1) % ROUNDS.length) => {
    sfxBoing()
    setRIdx(i)
    setSelLeft('')
    setMatched([])
    setMistakes(0)
  }

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="bio"
          size={62}
          line={`Tap a LEFT card, then tap its matching RIGHT twin (${round.name})!`}
        />
        <div className="flex flex-wrap gap-2 items-center">
          <ComicBurst word={`✓ ${matched.length}/4`} tone="cake" />
          {mistakes > 0 && <span className="pt-chip">Misses: {mistakes}</span>}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ROUNDS.map((r, ri) => (
          <button
            key={r.name}
            type="button"
            onClick={() => nextRound(ri)}
            className={`pt-pill ${ri === rIdx ? 'is-on' : ''}`}
            style={{ fontSize: '0.73rem' }}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-black/40 border border-white/15">
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase text-amber-300">1. Formula / Species</div>
          {round.pairs.map((p) => {
            const done = matched.includes(p.id)
            const active = selLeft === p.id
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                onClick={() => { sfxBoing(); setSelLeft(p.id) }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  background: done ? 'rgba(22,163,74,0.22)' : active ? '#D97706' : 'rgba(17,35,64,0.9)',
                  border: active ? '2px solid #FDE047' : '1px solid rgba(255,255,255,0.16)',
                  color: done ? '#86EFAC' : '#F8FAFC',
                }}
              >
                {done ? '✓ ' : ''}{p.left}
              </button>
            )
          })}
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase text-cyan-300">2. Matching Answer</div>
          {rights.map((p) => {
            const done = matched.includes(p.id)
            return (
              <button
                key={p.id}
                type="button"
                disabled={done || !selLeft}
                onClick={() => tapRight(p.id)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  background: done ? 'rgba(22,163,74,0.22)' : 'rgba(17,35,64,0.9)',
                  border: '1px solid rgba(56,189,248,0.34)',
                  color: done ? '#86EFAC' : '#E2E8F0',
                  opacity: !done && !selLeft ? 0.65 : 1,
                }}
              >
                {done ? '✓ ' : ''}{p.right}
              </button>
            )
          })}
        </div>
      </div>

      {roundDone && (
        <div className="text-center space-y-2.5 py-2">
          <ComicBurst word="⚡ CLEAN SWEEP +20 XP!" tone="banana" />
          <div>
            <button
              type="button"
              onClick={() => nextRound()}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black cursor-pointer"
              style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
            >
              Play Next Match Round →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
