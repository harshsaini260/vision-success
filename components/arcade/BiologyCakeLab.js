'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { sfxBanana, sfxBoing, sfxSplatter, sfxZap } from '@/lib/sfx'
import { ComicBurst, LabBuddy, LooneyOutroBadge } from '@/components/CartoonCrew'

/* ─── BIOLOGY "PIECE OF CAKE" CELL FACTORY + DNA HELICASE GAME ─── */

const ORGANELLES = [
  {
    id: 'nucleus',
    name: 'Nucleus (Boss Office)',
    emoji: '👑',
    bg: '#818CF8',
    cake: 'Holds the Master DNA Blueprint — gives orders for EVERY enzyme and protein in the cell!',
    trap: 'NEET Trap: Eukaryotes have a nuclear membrane; Prokaryotes (Bacteria) keep naked DNA in a Nucleoid!',
  },
  {
    id: 'mito',
    name: 'Mitochondria (Banana Generator)',
    emoji: '⚡',
    bg: '#FACC15',
    cake: 'Takes 1 Glucose cookie and churns out 38 ATP energy batteries via Krebs Cycle + ETS!',
    trap: 'Semi-autonomous organelle: owns its OWN circular DNA & 70S ribosomes (same as Bacteria)!',
  },
  {
    id: 'ribo',
    name: 'Ribosome (Chef Stand)',
    emoji: '🍔',
    bg: '#34D399',
    cake: 'Zero membrane! Reads mRNA tickets and stitches Amino Acids into proteins in seconds!',
    trap: '80S in Eukaryote cytoplasm; 70S inside Bacteria, Mitochondria & Chloroplasts!',
  },
  {
    id: 'golgi',
    name: 'Golgi Body (Amazon Dispatch)',
    emoji: '📦',
    bg: '#38BDF8',
    cake: 'Folds, glycoproteins-tags (cis → trans face), and ships proteins where the body needs them!',
    trap: 'Also constructs Acrosome of sperm and Glycoproteins/Glycolipids!',
  },
  {
    id: 'lyso',
    name: 'Lysosome (Clean-up Demolition)',
    emoji: '💣',
    bg: '#FB7185',
    cake: 'Packed with acid hydrolases (active at pH ~5!) — recycles old junk parts cleanly!',
    trap: 'Called "Suicidal Bag" — bursts during programmed cell cleanup (autolysis)!',
  },
]

const SEQ_POOL = ['A', 'T', 'G', 'C', 'A', 'C', 'G', 'T', 'G', 'A', 'C', 'T']
const COMP_DNA = { A: 'T', T: 'A', G: 'C', C: 'G' }
const COMP_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' }
const AMINO = ['Met (Start!)', 'Phe', 'Gly', 'Ser', 'Lys 🎉']

export default function BiologyCakeLab({ onEarnXp }) {
  const [subTab, setSubTab] = useState('dna') // 'dna' | 'cell'
  const [pickedOrg, setPickedOrg] = useState(ORGANELLES[1])
  const [mode, setMode] = useState('dna') // 'dna' | 'mrna'
  const [idx, setIdx] = useState(0)
  const [built, setBuilt] = useState([])
  const [streak, setStreak] = useState(0)
  const [oops, setOops] = useState(false)

  const targetLen = 9
  const seq = SEQ_POOL.slice(0, targetLen)
  const templateBase = seq[idx] || 'A'
  const expected = mode === 'dna' ? COMP_DNA[templateBase] : COMP_RNA[templateBase]
  const done = built.length >= targetLen

  const tapBase = (choice) => {
    if (done) return
    if (choice === expected) {
      sfxZap()
      setOops(false)
      const nextBuilt = [...built, choice]
      setBuilt(nextBuilt)
      setStreak((s) => s + 1)
      if (nextBuilt.length >= targetLen) {
        sfxBanana()
        onEarnXp?.(25, 'Biology DNA Zipper Master')
      } else {
        setIdx((i) => i + 1)
      }
    } else {
      sfxSplatter()
      setOops(true)
      setStreak(0)
    }
  }

  const resetDna = (nextMode = mode) => {
    sfxBoing()
    setMode(nextMode)
    setIdx(0)
    setBuilt([])
    setOops(false)
  }

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="bio"
          size={62}
          twoEyes={false}
          line={
            subTab === 'cell'
              ? `${pickedOrg.emoji} ${pickedOrg.name} — Biology really IS a Piece of Cake!`
              : done
                ? "GENIUS! DNA unzipped & Protein folded! That's all folks! 🍰"
                : `Template shows "${templateBase}" — tap its partner (${expected}) before Helicase zooms past!`
          }
        />
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => { sfxBoing(); setSubTab('dna') }}
            className={`pt-pill ${subTab === 'dna' ? 'is-on' : ''}`}
          >
            🧬 DNA Zipper Game
          </button>
          <button
            type="button"
            onClick={() => { sfxBoing(); setSubTab('cell') }}
            className={`pt-pill ${subTab === 'cell' ? 'is-on' : ''}`}
          >
            🍰 Cell Cake Factory
          </button>
        </div>
      </div>

      {subTab === 'cell' ? (
        <div className="space-y-3">
          {/* Interactive Organelle Board */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {ORGANELLES.map((org) => {
              const active = pickedOrg.id === org.id
              return (
                <motion.button
                  key={org.id}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  animate={active ? { y: [0, -5, 0] } : {}}
                  transition={{ duration: 0.45 }}
                  onClick={() => { sfxBoing(); setPickedOrg(org) }}
                  className="rounded-2xl p-3 text-center transition-all cursor-pointer"
                  style={{
                    background: active ? `${org.bg}28` : 'rgba(6,14,27,0.65)',
                    border: `2px solid ${active ? org.bg : 'rgba(226,236,248,0.14)'}`,
                  }}
                >
                  <div className="text-3xl mb-1">{org.emoji}</div>
                  <div className="text-xs font-bold text-white leading-tight">{org.name.split(' (')[0]}</div>
                </motion.button>
              )
            })}
          </div>

          <div className="rounded-2xl p-4 bg-[#FDF9EC] text-[#1B3B82] border border-[#E2D5B5] border-l-4 border-l-[#15803D] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
                🍰 Piece of Cake Analogy · {pickedOrg.name}
              </span>
              <ComicBurst word="EASY!" tone="cake" />
            </div>
            <p className="text-base sm:text-lg m-0" style={{ fontFamily: 'var(--font-pen)' }}>
              {pickedOrg.cake}
            </p>
            <div className="text-xs font-semibold px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-[#991B1B]">
              ★ {pickedOrg.trap}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 bg-black/35 p-3.5 sm:p-4 rounded-2xl border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => resetDna('dna')}
                className={`pt-pill ${mode === 'dna' ? 'is-on' : ''}`}
              >
                Replication (A↔T, G↔C)
              </button>
              <button
                type="button"
                onClick={() => resetDna('mrna')}
                className={`pt-pill ${mode === 'mrna' ? 'is-on' : ''}`}
              >
                Transcription mRNA (A→U!)
              </button>
            </div>
            <div className="flex items-center gap-2">
              {streak >= 3 && <ComicBurst word={`COMBO ×${streak}!`} tone="cake" />}
              <span className="text-xs font-bold text-emerald-300">
                {built.length}/{targetLen} Bonded
              </span>
            </div>
          </div>

          {/* DNA Double Helix Zipper Visualizer */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 overflow-x-auto py-3 px-1">
            {seq.map((b, i) => {
              const paired = built[i]
              const isCurrent = i === idx && !done
              return (
                <div key={i} className="flex flex-col items-center gap-1.5 shrink-0">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm transition-transform"
                    style={{
                      background: isCurrent ? '#FACC15' : 'rgba(56,189,248,0.2)',
                      color: isCurrent ? '#07101F' : '#BAE6FD',
                      border: `2px solid ${isCurrent ? '#FEF08A' : 'rgba(56,189,248,0.45)'}`,
                      transform: isCurrent ? 'scale(1.14)' : 'scale(1)',
                    }}
                  >
                    {b}
                  </div>
                  <div className="text-[10px] text-gray-400 font-bold">
                    {paired ? (b === 'G' || b === 'C' ? '≡' : '=') : '⇣'}
                  </div>
                  <motion.div
                    initial={paired ? { scale: 0.4 } : {}}
                    animate={{ scale: 1 }}
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm"
                    style={{
                      background: paired ? 'rgba(74,222,128,0.24)' : 'rgba(255,255,255,0.06)',
                      color: paired ? '#86EFAC' : 'rgba(226,236,248,0.4)',
                      border: `2px dashed ${paired ? '#4ADE80' : 'rgba(226,236,248,0.22)'}`,
                    }}
                  >
                    {paired || (isCurrent ? '?' : '·')}
                  </motion.div>
                </div>
              )
            })}
          </div>

          {!done ? (
            <div className="space-y-2.5 text-center">
              <div className="text-xs text-gray-300">
                Helicase unzipped <b className="text-amber-300 text-sm">{templateBase}</b> — match its partner ({mode === 'dna' ? 'DNA' : 'mRNA has Uracil U instead of T!'}):
                {oops && <span className="ml-2 text-rose-400 font-bold">OOPS! Remember A=T/U, G≡C!</span>}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {(mode === 'dna' ? ['A', 'T', 'G', 'C'] : ['A', 'U', 'G', 'C']).map((btn) => (
                  <button
                    key={btn}
                    type="button"
                    onClick={() => tapBase(btn)}
                    className="w-12 h-12 rounded-2xl text-lg font-black transition-transform active:scale-90 cursor-pointer"
                    style={{
                      background: 'linear-gradient(145deg, #FEF08A, #FACC15)',
                      color: '#422006',
                      border: '2px solid #92400E',
                      boxShadow: '0 4px 0 #92400E',
                    }}
                  >
                    {btn}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-center text-xs text-emerald-300 font-bold">
                🧬 Ribosome Assembled Polypeptide: {AMINO.slice(0, 4).join(' → ')}
              </div>
              <LooneyOutroBadge
                title="BIOLOGY = PIECE OF CAKE! 🍰"
                sub={`Completed ${mode === 'dna' ? 'DNA Replication (A=T, G≡C)' : 'RNA Transcription (A=U, G≡C)'} · +25 Banana XP`}
              />
              <div className="text-center">
                <button type="button" onClick={() => resetDna(mode)} className="pt-pill is-on">
                  ↻ Unzip New Helix
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
