'use client'

import { useState } from 'react'
import { sfxBanana, sfxBoing, sfxPop, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── KITCHEN pH & CLASS 10 SALTS COLOR LAB ───
   Interactive Universal Indicator pH spectrum (0–14) showing H+ vs OH- shift,
   Litmus/Phenolphthalein strip tests & Class 10 Salt Preparation challenges! */

const SUBSTANCES = [
  { name: 'Battery H₂SO₄',       ph: 1.0,  col: '#DC2626', role: 'Strong Acid',   fact: 'Massive excess of H⁺ / H₃O⁺ ions (Turns Blue Litmus fiery RED)!' },
  { name: 'Lemon Citric Juice',  ph: 2.3,  col: '#EA580C', role: 'Weak Acid',     fact: 'Edible organic acid — sour taste, pH below 5.5 erodes tooth enamel!' },
  { name: 'Acid Rain Sample',    ph: 5.1,  col: '#F59E0B', role: 'Polluted Rain', fact: 'Rain below pH 5.6 dissolves marble (CaCO₃) & stresses river fish!' },
  { name: 'Pure Distilled H₂O',  ph: 7.0,  col: '#16A34A', role: 'Neutral',       fact: 'Equal [H⁺] = [OH⁻] = 10⁻⁷ M! Green on Universal Indicator strip.' },
  { name: 'Human Blood Plasma',  ph: 7.4,  col: '#0D9488', role: 'Weakly Basic',  fact: 'Tightly buffered around 7.35–7.45 — tiny shift threatens life!' },
  { name: 'Baking Soda (NaHCO₃)',ph: 8.5,  col: '#0284C7', role: 'Mild Base',     fact: 'Neutralises Bee / Nettle Methanoic acid sting cleanly!' },
  { name: 'Milk of Magnesia',    ph: 10.5, col: '#2563EB', role: 'Antacid Base',  fact: 'Mg(OH)₂ soothes excess stomach HCl safely without hurting gut!' },
  { name: 'Drain Cleaner NaOH',  ph: 13.8, col: '#7E22CE', role: 'Strong Alkali', fact: 'High [OH⁻] density — turns Phenolphthalein bright MAGENTA PINK!' },
]

const SALT_RECIPES = [
  {
    q: 'Bake Gypsum (CaSO₄·2H₂O) cleanly into Plaster of Paris without charring it into Dead Burnt Plaster!',
    opts: ['Heat strictly at 373 K (100°C)', 'Boil at 500°C', 'Dissolve in NaOH'],
    a: 0,
    why: 'Heating carefully at 373 K removes 1½ H₂O leaving CaSO₄·½H₂O! Above 373 K destroys all crystal water!',
  },
  {
    q: 'Electrolysis of Brine (NaCl + H₂O) gives NaOH alkali. Which toxic yellow-green gas collects at ANODE (+)?',
    opts: ['Hydrogen H₂', 'Chlorine Cl₂ (Cl⁻ gives e⁻ at +Anode!)', 'Oxygen O₂'],
    a: 1,
    why: 'Chlor-Alkali: 2NaCl + 2H₂O → 2NaOH + Cl₂(Anode +) + H₂(Cathode −)!',
  },
  {
    q: 'Pass Chlorine gas (Cl₂) directly over DRY Slaked Lime Ca(OH)₂ to manufacture:',
    opts: ['Washing Soda', 'Bleaching Powder (CaOCl₂)', 'Baking Powder'],
    a: 1,
    why: 'Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O cleanly forms Calcium Oxychloride (Bleaching Powder)!',
  },
  {
    q: 'Add edible Tartaric Acid to Baking Soda (NaHCO₃) for soft spongy cakes because Tartaric Acid:',
    opts: ['Turns cake blue', 'Neutralises bitter Na₂CO₃ taste leaving pleasant fluffy CO₂!', 'Removes water'],
    a: 1,
    why: 'On heating, 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑; mild Tartaric Acid neutralises bitter washing-soda taste!',
  },
]

export default function PhKitchenLabGame({ onEarnXp }) {
  const [subIdx, setSubIdx] = useState(3)
  const [saltIdx, setSaltIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [wins, setWins] = useState(0)

  const item = SUBSTANCES[subIdx]
  const hCount = Math.max(1, Math.round(14 - item.ph))
  const ohCount = Math.max(1, Math.round(item.ph))
  const phenColor = item.ph >= 8.3 ? '#EC4899' : '#E2E8F0'
  const blueLitmus = item.ph < 6.8 ? '#EF4444' : '#3B82F6'
  const redLitmus = item.ph > 7.2 ? '#3B82F6' : '#EF4444'

  const curSalt = SALT_RECIPES[saltIdx]

  const solveSalt = (oi) => {
    if (picked !== null) return
    setPicked(oi)
    if (oi === curSalt.a) {
      sfxBanana()
      setWins((w) => w + 1)
      onEarnXp?.(18, `Salt Chef #${saltIdx + 1}`)
    } else {
      sfxSplatter()
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Live Beaker Spectrum */}
        <div className="rounded-2xl p-4 bg-[#060E1B] border border-white/15 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
            🧫 Drop Any Household Sample into Indicator Beaker
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SUBSTANCES.map((s, si) => (
              <button
                key={s.name}
                type="button"
                onClick={() => { sfxPop(); setSubIdx(si) }}
                className={`pt-pill ${subIdx === si ? 'is-on' : ''}`}
                style={{ fontSize: '0.72rem' }}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-1">
            <div
              className="w-28 h-28 rounded-b-3xl rounded-t-lg border-2 border-white/40 flex flex-col items-center justify-center shrink-0 transition-colors duration-300"
              style={{ background: `linear-gradient(180deg, rgba(255,255,255,0.08) 25%, ${item.col} 35%)` }}
            >
              <span className="text-xl font-black text-white drop-shadow">pH {item.ph.toFixed(1)}</span>
              <span className="text-[10px] font-bold text-white/95 uppercase">{item.role}</span>
            </div>

            <div className="space-y-2 text-xs text-gray-200 min-w-0">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded font-bold text-white" style={{ background: blueLitmus }}>
                  Blue Litmus → {item.ph < 6.8 ? 'RED' : 'Blue'}
                </span>
                <span className="px-2 py-0.5 rounded font-bold text-white" style={{ background: redLitmus }}>
                  Red Litmus → {item.ph > 7.2 ? 'BLUE' : 'Red'}
                </span>
                <span className="px-2 py-0.5 rounded font-bold" style={{ background: phenColor, color: item.ph >= 8.3 ? '#FFF' : '#0F172A' }}>
                  Phenolphthalein
                </span>
              </div>
              <p className="m-0 text-xs text-amber-100">{item.fact}</p>
              <div className="text-[11px] text-gray-400">
                Relative Ions: <span className="text-rose-400 font-bold">{hCount} H⁺</span> vs <span className="text-cyan-300 font-bold">{ohCount} OH⁻</span>
              </div>
            </div>
          </div>
        </div>

        {/* Salt Chef Quiz */}
        <div className="rounded-2xl p-4 bg-[#060E1B] border border-amber-400/35 space-y-3">
          <div className="flex justify-between items-center text-xs font-bold text-amber-300">
            <span>🧂 BOARD SALT CHEF ({saltIdx + 1}/{SALT_RECIPES.length})</span>
            <span>Mastered: {wins}</span>
          </div>
          <p className="text-sm font-semibold text-white m-0">{curSalt.q}</p>
          <div className="grid gap-1.5">
            {curSalt.opts.map((opt, oi) => {
              const sel = picked === oi
              const ok = oi === curSalt.a
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => solveSalt(oi)}
                  className="p-2.5 rounded-xl text-left text-xs font-bold cursor-pointer border"
                  style={{
                    background: picked === null ? 'rgba(255,255,255,0.06)' : ok ? 'rgba(22,163,74,0.28)' : sel ? 'rgba(220,38,38,0.28)' : 'rgba(255,255,255,0.03)',
                    borderColor: picked === null ? 'rgba(255,255,255,0.16)' : ok ? '#4ADE80' : sel ? '#F87171' : 'rgba(255,255,255,0.1)',
                    color: '#F8FAFC',
                  }}
                >
                  {opt}
                </button>
              )
            })}
          </div>
          {picked !== null && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs text-emerald-300 font-medium">
                <ComicBurst word={picked === curSalt.a ? 'YUM ✓!' : 'BURNT!'} tone={picked === curSalt.a ? 'cake' : 'oops'} />
                <span>{curSalt.why}</span>
              </div>
              <button
                type="button"
                onClick={() => { sfxBoing(); setPicked(null); setSaltIdx((i) => (i + 1) % SALT_RECIPES.length) }}
                className="pt-cozy-btn-ink"
                style={{ fontSize: '0.74rem' }}
              >
                Next Salt Recipe →
              </button>
            </div>
          )}
        </div>
      </div>

      <LabBuddy
        mood="chem"
        size={46}
        line={`Look! Low pH (${item.ph.toFixed(1)}) crowds beaker with acidic H⁺ protons, while High pH pushes basic OH⁻. Always pour Acid slowly INTO Water — never Water into Acid!`}
      />
    </div>
  )
}
