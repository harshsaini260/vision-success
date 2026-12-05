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
import '@/components/portal/portal.css'

/* ─── CARTOON SCIENCE & CONCEPT ARCADE ───
   Turns Physics, Chemistry, Maths & Biology into bouncing molecules,
   DNA zippers, ACME spring cannons & rapid-fire Banana Blitz! */

const LABS = [
  { id: 'chem', label: '🧪 Chemistry: Molecules Bounce & Bond' },
  { id: 'bio',  label: '🍰 Biology: Piece of Cake & DNA' },
  { id: 'phys', label: '🚀 Physics: ACME Cannon & Bulbs' },
  { id: 'quiz', label: '🍌 Banana Blitz 45s Game' },
]

export default function ScienceArcade({ studentId = '', initialLab = 'chem' }) {
  const [tab, setTab] = useState(initialLab)
  const [sessionXp, setSessionXp] = useState(0)

  useEffect(() => {
    if (initialLab && LABS.some((l) => l.id === initialLab)) setTab(initialLab)
  }, [initialLab])

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('lab')
      if (q && LABS.some((l) => l.id === q)) setTab(q)
    } catch {}
  }, [])

  const earnXp = async (pts, reason) => {
    setSessionXp((x) => x + pts)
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
            🍌 Interactive Cartoon Concept Playground
          </p>
          <h2 id="arcade-heading" className="vp-h2" style={{ marginBottom: 0 }}>
            Learn Like a <em>Cartoon.</em> Score Like a <em>Topper.</em>
          </h2>
        </div>
        {sessionXp > 0 && (
          <button
            type="button"
            onClick={() => sfxBanana()}
            className="pt-score-badge is-high"
          >
            🍌 Earned Today: +{sessionXp} XP
          </button>
        )}
      </div>

      {/* Lab Selector Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {LABS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => { sfxBoing(); setTab(l.id) }}
            className={`pt-pill ${tab === l.id ? 'is-on' : ''}`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {tab === 'chem' && <MoleculeLab onEarnXp={earnXp} />}
      {tab === 'bio'  && <BiologyCakeLab onEarnXp={earnXp} />}
      {tab === 'phys' && <PhysicsAcmeLab onEarnXp={earnXp} />}
      {tab === 'quiz' && <BananaBlitzQuiz onEarnXp={earnXp} />}
    </section>
  )
}
