'use client'

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { doc, increment, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { sfxBanana, sfxBoing } from '@/lib/sfx'
import MoleculeLab from '@/components/arcade/MoleculeLab'
import BiologyCakeLab from '@/components/arcade/BiologyCakeLab'
import PhysicsAcmeLab from '@/components/arcade/PhysicsAcmeLab'
import BananaBlitzQuiz from '@/components/arcade/BananaBlitzQuiz'
import OrganicSynthGame from '@/components/arcade/OrganicSynthGame'
import OpticsRayGame from '@/components/arcade/OpticsRayGame'
import CalculusGraphSprint from '@/components/arcade/CalculusGraphSprint'
import PeriodicMatchGame from '@/components/arcade/PeriodicMatchGame'
import TrigPlaygroundGame from '@/components/arcade/TrigPlaygroundGame'
import CircuitBuilderGame from '@/components/arcade/CircuitBuilderGame'
import PhKitchenLabGame from '@/components/arcade/PhKitchenLabGame'
import TrapBusterGame from '@/components/arcade/TrapBusterGame'
import '@/components/portal/portal.css'

/* ─── CARTOON SCIENCE, MATHS & ORGANIC ARCADE (12 PLAYABLE LABS) ───
   Turns Organic Synthesis, Trigonometry, Live Circuits, Kitchen pH & Salts,
   Board Trap Hunting, Molecules, Optics Rays, Bio DNA/Cell, Calculus Graphs,
   Inorganic Shapes, ACME Physics & 45s Banana Blitz into hands-on play! */

const LABS = [
  { id: 'organic', label: '⚗️ Organic Chef & Flasks' },
  { id: 'trig',    label: '📐 Surinder Sir Trig Lab' },
  { id: 'circuit', label: '⚡ Live Circuit & Bulbs' },
  { id: 'ph',      label: '🧫 pH & 5-Salt Beaker' },
  { id: 'traps',   label: '🎯 Board Trap Busters' },
  { id: 'optics',  label: '🔭 Optics Ray Bench' },
  { id: 'maths',   label: '📈 Maths Graph Hunter' },
  { id: 'bio',     label: '🍰 Bio Cake & DNA' },
  { id: 'chem',    label: '🧪 Molecules Bounce' },
  { id: 'match',   label: '⚛️ VSEPR & Salt Match' },
  { id: 'phys',    label: '🚀 ACME Physics Cannon' },
  { id: 'quiz',    label: '🍌 Banana Blitz 45s' },
]

const QUEST_KEY = 'vs-arcade-progress-v1'

export default function ScienceArcade({ studentId = '', initialLab = 'organic' }) {
  const [tab, setTab] = useState(LABS.some((l) => l.id === initialLab) ? initialLab : 'organic')
  const [sessionXp, setSessionXp] = useState(0)
  const [visitedLabs, setVisitedLabs] = useState(['organic'])
  const [winsCount, setWinsCount] = useState(0)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(QUEST_KEY) || '{}')
      if (Array.isArray(saved.visited) && saved.visited.length) setVisitedLabs(saved.visited)
      if (typeof saved.xp === 'number') setSessionXp(saved.xp)
      if (typeof saved.wins === 'number') setWinsCount(saved.wins)
    } catch {}
  }, [])

  const saveLocalProgress = (nextVisited, nextXp, nextWins) => {
    try {
      localStorage.setItem(QUEST_KEY, JSON.stringify({ visited: nextVisited, xp: nextXp, wins: nextWins }))
    } catch {}
  }

  const switchLab = (id) => {
    sfxBoing()
    setTab(id)
    setVisitedLabs((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      saveLocalProgress(next, sessionXp, winsCount)
      return next
    })
  }

  useEffect(() => {
    if (initialLab && LABS.some((l) => l.id === initialLab)) {
      setTab(initialLab)
      setVisitedLabs((prev) => (prev.includes(initialLab) ? prev : [...prev, initialLab]))
    }
  }, [initialLab])

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('lab')
      if (q && LABS.some((l) => l.id === q)) {
        setTab(q)
        setVisitedLabs((prev) => (prev.includes(q) ? prev : [...prev, q]))
      }
    } catch {}
  }, [])

  const earnXp = async (pts, reason) => {
    const nextXp = sessionXp + pts
    const nextWins = winsCount + 1
    setSessionXp(nextXp)
    setWinsCount(nextWins)
    saveLocalProgress(visitedLabs, nextXp, nextWins)

    if (!studentId || !pts) return
    try {
      await updateDoc(doc(db, 'students', studentId), {
        xp: increment(pts),
        progressUpdatedAt: new Date().toISOString(),
      })
      toast.success(`+${pts} Banana Vision XP saved (${reason})! 🍌`)
    } catch {
      // Quiet fallback for parent viewers or guest browsers
    }
  }

  const missions = [
    { done: visitedLabs.length >= 3, label: `Try 3 Labs (${Math.min(3, visitedLabs.length)}/3)` },
    { done: winsCount >= 2, label: `Solve 2 Challenges (${Math.min(2, winsCount)}/2)` },
    { done: sessionXp >= 40, label: `Score +40 XP (${Math.min(40, sessionXp)}/40)` },
  ]

  return (
    <section
      id="science-arcade"
      aria-labelledby="arcade-heading"
      className="pt-card space-y-4 overflow-hidden"
      style={{
        background: 'linear-gradient(155deg, rgba(17, 35, 64, 0.94), rgba(6, 14, 27, 0.98))',
        border: '1.5px solid rgba(250, 204, 21, 0.38)',
        boxShadow: '0 20px 50px -20px rgba(0,0,0,0.72)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="vp-kicker" style={{ marginBottom: '0.25rem', color: '#FDE047' }}>
            🍌 Interactive Science, Maths &amp; Organic Arcade · {LABS.length} Playable Labs
          </p>
          <h2 id="arcade-heading" className="vp-h2" style={{ marginBottom: 0 }}>
            Learn Like a <em>Cartoon.</em> Score Like a <em>Topper.</em>
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="pt-chip" style={{ background: 'rgba(56,189,248,0.14)', color: '#BAE6FD', borderColor: 'rgba(56,189,248,0.35)' }}>
            🧭 Explored {visitedLabs.length}/{LABS.length}
          </span>
          {sessionXp > 0 && (
            <button
              type="button"
              onClick={() => sfxBanana()}
              className="pt-score-badge is-high"
            >
              🍌 Vision XP: +{sessionXp}
            </button>
          )}
        </div>
      </div>

      {/* Interactive Student Daily Quests Strip */}
      <div className="flex flex-wrap gap-2 items-center rounded-xl px-3 py-2 bg-white/5 border border-amber-400/25">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 mr-1">
          🏆 Daily Study Quests:
        </span>
        {missions.map((m) => (
          <span
            key={m.label}
            className="px-2.5 py-1 rounded-full text-[11px] font-bold border"
            style={{
              background: m.done ? 'rgba(22,163,74,0.22)' : 'rgba(255,255,255,0.05)',
              borderColor: m.done ? 'rgba(74,222,128,0.55)' : 'rgba(255,255,255,0.16)',
              color: m.done ? '#86EFAC' : '#CBD5E1',
            }}
          >
            {m.done ? '✓ ' : '○ '}{m.label}
          </span>
        ))}
      </div>

      {/* 12-Game Selector Tabs */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select science or maths lab">
        {LABS.map((l) => (
          <button
            key={l.id}
            type="button"
            role="tab"
            aria-selected={tab === l.id}
            onClick={() => switchLab(l.id)}
            className={`pt-pill ${tab === l.id ? 'is-on' : ''}`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {tab === 'organic' && <OrganicSynthGame onEarnXp={earnXp} />}
      {tab === 'trig'    && <TrigPlaygroundGame onEarnXp={earnXp} />}
      {tab === 'circuit' && <CircuitBuilderGame onEarnXp={earnXp} />}
      {tab === 'ph'      && <PhKitchenLabGame onEarnXp={earnXp} />}
      {tab === 'traps'   && <TrapBusterGame onEarnXp={earnXp} />}
      {tab === 'chem'    && <MoleculeLab onEarnXp={earnXp} />}
      {tab === 'optics'  && <OpticsRayGame onEarnXp={earnXp} />}
      {tab === 'bio'     && <BiologyCakeLab onEarnXp={earnXp} />}
      {tab === 'maths'   && <CalculusGraphSprint onEarnXp={earnXp} />}
      {tab === 'match'   && <PeriodicMatchGame onEarnXp={earnXp} />}
      {tab === 'phys'    && <PhysicsAcmeLab onEarnXp={earnXp} />}
      {tab === 'quiz'    && <BananaBlitzQuiz onEarnXp={earnXp} />}
    </section>
  )
}
