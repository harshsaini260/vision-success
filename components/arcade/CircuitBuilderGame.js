'use client'

import { useState } from 'react'
import { sfxBanana, sfxBoing, sfxPop, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── LIVE CIRCUIT & BULB BRIGHTNESS LAB (CLASS 10 & 12 PHYSICS) ───
   Visually resolves the famous CBSE Board paradox:
   Why does a 60W bulb outshine a 100W bulb in SERIES, while 100W wins in PARALLEL!
   Plus interactive n²R stretched-wire check! */

const MISSIONS = [
  {
    id: 'series-trap',
    title: 'Prove the 60W > 100W Series Bulb Paradox!',
    desc: 'Wire Bulb A (60W-220V) & Bulb B (100W-220V) in SERIES so lower-watt Bulb A glows BRIGHTER than Bulb B!',
    check: (mode, wA, wB, stretch, pA, pB) => mode === 'series' && wA === 60 && wB === 100 && pA > pB,
  },
  {
    id: 'parallel-home',
    title: 'Switch House Sockets to Safe Parallel Mode',
    desc: 'Wire 60W & 100W in PARALLEL so 100W shines BRIGHTER (drawing independent full voltage)!',
    check: (mode, wA, wB, stretch, pA, pB) => mode === 'parallel' && pA !== pB && ((wA > wB && pA > pB) || (wB > wA && pB > pA)),
  },
  {
    id: 'wire-stretch',
    title: 'Trigger the 4× Wire-Stretch Resistance Jump (n²R)',
    desc: 'Toggle "Stretch Circuit Wire 2×" and watch effective resistance jump 4× while current I drops to ¼!',
    check: (mode, wA, wB, stretch) => stretch === 2,
  },
]

// Nominal resistance on standard 220V reference: R = 220² / P_rated
const rOf = (watts) => Math.round((220 * 220) / watts)

export default function CircuitBuilderGame({ onEarnXp }) {
  const [mode, setMode] = useState('series') // 'series' | 'parallel'
  const [volt, setVolt] = useState(220)
  const [wA, setWA] = useState(60)
  const [wB, setWB] = useState(100)
  const [stretch, setStretch] = useState(1) // 1 or 2 -> multiplies resistances n²!
  const [mIdx, setMIdx] = useState(0)
  const [verdict, setVerdict] = useState('')
  const [wins, setWins] = useState(0)

  const RA = rOf(wA) * (stretch * stretch)
  const RB = rOf(wB) * (stretch * stretch)

  const req = mode === 'series' ? RA + RB : (RA * RB) / (RA + RB)
  const totalI = volt / req
  const iA = mode === 'series' ? totalI : volt / RA
  const iB = mode === 'series' ? totalI : volt / RB
  const pA = iA * iA * RA
  const pB = iB * iB * RB

  const glowScale = Math.max(pA, pB, 1)
  const normA = pA / glowScale
  const normB = pB / glowScale

  const mission = MISSIONS[mIdx]

  const verifyMission = () => {
    if (mission.check(mode, wA, wB, stretch, pA, pB)) {
      sfxBanana()
      setWins((w) => w + 1)
      setVerdict(`⚡ CIRCUIT MASTERED! ${mission.title} (+20 XP)!`)
      onEarnXp?.(20, `Circuit Lab: ${mission.id}`)
    } else {
      sfxSplatter()
      setVerdict(`Close! Look at current values and adjust Series/Parallel or Stretch (${stretch}×).`)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl p-3 bg-amber-400/10 border border-amber-400/35">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            🎯 Mission {mIdx + 1}/{MISSIONS.length} · Solved: {wins}
          </div>
          <div className="text-sm font-bold text-white">{mission.title}</div>
          <div className="text-xs text-gray-300">{mission.desc}</div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={verifyMission} className="pt-cozy-btn-gold" style={{ fontSize: '0.75rem' }}>
            ✓ Check Circuit
          </button>
          <button
            type="button"
            onClick={() => { sfxPop(); setVerdict(''); setMIdx((i) => (i + 1) % MISSIONS.length) }}
            className="pt-copy-btn"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#E2ECF8', borderColor: 'rgba(255,255,255,0.2)' }}
          >
            Next Mission →
          </button>
        </div>
      </div>

      {verdict && (
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-200">
          <ComicBurst word={verdict.includes('MASTERED') ? 'ZAP ✓!' : 'TWEAK IT!'} tone={verdict.includes('MASTERED') ? 'zap' : 'oops'} />
          <span>{verdict}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Live Glowing Bulbs Workbench */}
        <div className="rounded-2xl p-4 bg-[#060E1B] border border-sky-400/30 space-y-3">
          <div className="grid grid-cols-2 gap-3 text-center">
            {[
              { lbl: `Bulb A (${wA}W)`, r: RA, cur: iA, pwr: pA, glow: normA },
              { lbl: `Bulb B (${wB}W)`, r: RB, cur: iB, pwr: pB, glow: normB },
            ].map((b) => (
              <div
                key={b.lbl}
                className="rounded-xl p-3 border transition"
                style={{
                  background: `radial-gradient(circle at 50% 35%, rgba(250,204,21,${0.12 + 0.55 * b.glow}), rgba(10,20,38,0.95) 75%)`,
                  borderColor: b.glow > 0.85 ? '#FACC15' : 'rgba(226,236,248,0.18)',
                  boxShadow: b.glow > 0.85 ? '0 0 28px rgba(250,204,21,0.35)' : 'none',
                }}
              >
                <div className="text-3xl leading-none mb-1" style={{ filter: `drop-shadow(0 0 ${Math.round(b.glow * 16)}px #FACC15)` }}>
                  💡
                </div>
                <div className="text-xs font-extrabold text-white">{b.lbl}</div>
                <div className="text-[11px] text-amber-200 mt-1">
                  R = <strong>{b.r} Ω</strong> · I = {b.cur.toFixed(2)} A
                </div>
                <div className="text-sm font-black mt-0.5" style={{ color: b.glow > 0.85 ? '#FDE047' : '#93C5FD' }}>
                  Glow = {b.pwr.toFixed(1)} W
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl p-2.5 bg-white/5 border border-white/10 flex flex-wrap justify-between text-xs text-gray-200">
            <span>Net R_eq = <strong className="text-sky-300">{req.toFixed(1)} Ω</strong></span>
            <span>Battery Draw I = <strong className="text-emerald-300">{totalI.toFixed(2)} A</strong></span>
            <span>Total Power = <strong className="text-amber-300">{(pA + pB).toFixed(1)} W</strong></span>
          </div>
        </div>

        {/* Interactive Knobs */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => { sfxBoing(); setMode('series') }}
              className={`pt-pill ${mode === 'series' ? 'is-on' : ''}`}
            >
              🔗 Wire in SERIES (Same I)
            </button>
            <button
              type="button"
              onClick={() => { sfxBoing(); setMode('parallel') }}
              className={`pt-pill ${mode === 'parallel' ? 'is-on' : ''}`}
            >
              ⚡ Wire in PARALLEL (Home Same V)
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => { sfxPop(); setWA((w) => (w === 60 ? 100 : 60)) }}
              className="p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-white cursor-pointer"
            >
              Bulb A: <span className="text-amber-300">{wA}W</span> (Tap swap)
            </button>
            <button
              type="button"
              onClick={() => { sfxPop(); setWB((w) => (w === 100 ? 60 : 100)) }}
              className="p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-white cursor-pointer"
            >
              Bulb B: <span className="text-amber-300">{wB}W</span> (Tap swap)
            </button>
          </div>

          <div className="rounded-xl p-3 bg-white/5 border border-white/15 space-y-2">
            <div className="flex justify-between text-xs font-bold text-amber-200">
              <span>Supply Voltage: {volt} V</span>
              <button
                type="button"
                onClick={() => { sfxBoing(); setStretch((s) => (s === 1 ? 2 : 1)) }}
                className="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                style={{
                  background: stretch === 2 ? '#FACC15' : 'rgba(56,189,248,0.2)',
                  color: stretch === 2 ? '#422006' : '#BAE6FD',
                }}
              >
                {stretch === 2 ? '✓ Wire Stretched 2× (R = 4×!)' : '📏 Stretch Wire 2× Length'}
              </button>
            </div>
            <input
              type="range"
              min="110"
              max="240"
              step="10"
              value={volt}
              onChange={(e) => setVolt(Number(e.target.value))}
              className="w-full accent-amber-400"
              aria-label="Circuit voltage slider"
            />
          </div>

          <LabBuddy
            mood="phys"
            size={48}
            line={mode === 'series'
              ? `In SERIES, identical current ${totalI.toFixed(2)}A hits both bulbs — so higher-resistance ${Math.min(wA, wB)}W bulb (R=${Math.max(RA, RB)}Ω) turns ${Math.round(Math.max(pA, pB))}W brightest!`
              : `In PARALLEL, full ${volt}V feeds each socket separately — so ${Math.max(wA, wB)}W draws maximum current & shines brightest!`}
          />
        </div>
      </div>
    </div>
  )
}
