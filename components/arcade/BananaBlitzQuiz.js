'use client'

import { useEffect, useState } from 'react'
import { sfxBanana, sfxBoing, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy, LooneyOutroBadge } from '@/components/CartoonCrew'

/* ─── BANANA BLITZ 45s SCIENCE SPRINT ───
   Lightning-fast Looney-styled revision game across PCM & PCB concepts! */

const QUESTIONS = [
  { s: 'Bio', q: 'In S-phase of Cell Cycle, if DNA doubles 2C → 4C, what happens to Chromosome count (2n)?', opts: ['Stays 2n (Unchanged!)', 'Doubles to 4n', 'Halves to n', 'Vanishes'], a: 0, why: 'Chromatids copy, centromeres count stays identical → 2n stays 2n!' },
  { s: 'Chem', q: 'Two unequal bulbs (40W & 100W) wired in SERIES — which glows brighter?', opts: ['100W Bulb', '40W Bulb (High R!)', 'Both Equal', 'Neither glows'], a: 1, why: 'In Series current I is same: P = I²R, and 40W has higher resistance R = V²/W!' },
  { s: 'Phys', q: 'Projectile launched at 30° gives Range R. Which other angle hits the exact same Range R?', opts: ['45°', '60° (Complementary!)', '75°', '90°'], a: 1, why: 'Complementary angles θ and (90° − θ) always yield identical range!' },
  { s: 'Bio', q: 'DNA Polymerase ONLY builds new DNA in which polarity direction?', opts: ['3′ → 5′', '5′ → 3′ Always!', 'Both directions', 'Random loops'], a: 1, why: 'DNA Polymerase adds dNTPs ONLY onto the 3′-OH end → 5′ → 3′!' },
  { s: 'Chem', q: 'Which Chemistry species gives a Positive Iodoform yellow ppt (CHI₃)?', opts: ['CH₃OH (Methanol)', 'Ethanol / Acetone (CH₃CO−)', 'Benzene', 'Formic Acid'], a: 1, why: 'Needs a CH₃−C(=O)− or CH₃−CH(OH)− group!' },
  { s: 'Math', q: 'If A is a 3 × 3 invertible matrix with |A| = 5, what is |adj A|?', opts: ['5', '15', '25 (5^(3−1))', '125'], a: 2, why: '|adj A| = |A|^(n−1) = 5² = 25!' },
  { s: 'Phys', q: 'Glass lens dipped into a liquid with HIGHER refractive index than glass becomes:', opts: ['Still converging', 'Diverging & f increases', 'Mirror', 'Opaque'], a: 1, why: '1/f = (μ_lens/μ_med − 1)(1/R₁ − 1/R₂) flips sign when μ_med > μ_lens!' },
  { s: 'Bio', q: 'In Acid Rain / Stomach / Lysosomes, hydrolase enzymes activate best at which pH?', opts: ['Strongly Basic (pH 10)', 'Neutral (pH 7)', 'Acidic (pH ~5)', 'pH 14'], a: 2, why: 'Proton pumps acidify lysosomes so Acid Hydrolases chew debris cleanly!' },
  { s: 'Chem', q: 'By Molecular Orbital Theory, why is liquid Oxygen (O₂, 16 e⁻) attracted to magnets?', opts: ['Diamagnetic', 'Paramagnetic (2 unpaired π* e⁻)', 'Radioactive', 'Metallic bond'], a: 1, why: '10 or 16 total electrons have 2 unpaired antibonding electrons → Paramagnetic!' },
  { s: 'Math', q: '(secθ + tanθ)(secθ − tanθ) is ALWAYS equal to:', opts: ['0', 'sin²θ', '1', '2'], a: 2, why: '1 + tan²θ = sec²θ ⇒ sec²θ − tan²θ = 1!' },
]

export default function BananaBlitzQuiz({ onEarnXp }) {
  const [phase, setPhase] = useState('idle') // 'idle' | 'play' | 'over'
  const [sec, setSec] = useState(45)
  const [qIdx, setQIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [best, setBest] = useState(0)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    try { setBest(Number(localStorage.getItem('vs-banana-best') || 0)) } catch {}
  }, [])

  useEffect(() => {
    if (phase !== 'play') return
    if (sec <= 0) {
      setPhase('over')
      if (score > 0) onEarnXp?.(Math.min(60, Math.round(score / 4)), 'Banana Blitz Arcade Run')
      return
    }
    const id = setTimeout(() => setSec((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [phase, sec, score, onEarnXp])

  const start = () => {
    sfxBoing()
    setPhase('play')
    setSec(45)
    setQIdx(0)
    setScore(0)
    setStreak(0)
    setFeedback(null)
  }

  const pick = (optIdx) => {
    if (phase !== 'play') return
    const q = QUESTIONS[qIdx % QUESTIONS.length]
    if (optIdx === q.a) {
      const nextStreak = streak + 1
      const pts = 10 * Math.min(5, nextStreak)
      const nextScore = score + pts
      sfxBanana()
      setStreak(nextStreak)
      setScore(nextScore)
      setFeedback({ ok: true, msg: `+${pts} pts! ${q.why}` })
      if (nextScore > best) {
        setBest(nextScore)
        try { localStorage.setItem('vs-banana-best', String(nextScore)) } catch {}
      }
    } else {
      sfxSplatter()
      setStreak(0)
      setFeedback({ ok: false, msg: `Oops! Answer: "${q.opts[q.a]}" — ${q.why}` })
    }
    setQIdx((i) => i + 1)
  }

  const cur = QUESTIONS[qIdx % QUESTIONS.length]

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="banana"
          size={62}
          line={
            phase === 'idle'
              ? '45 Seconds! Beat high score & earn BANANA FEVER ×5 multipliers!'
              : phase === 'over'
                ? `Score: ${score} pts! Best Record: ${best} pts!`
                : streak >= 3
                  ? `🔥 BANANA FEVER ×${Math.min(5, streak)} COMBO! Keep going!`
                  : `Fast tap! High Score to beat: ${best}`
          }
        />
        <div className="flex flex-wrap items-center gap-2">
          {phase === 'play' && <ComicBurst word={`⏱ ${sec}s`} tone={sec <= 10 ? 'oops' : 'zap'} />}
          <span className="pt-score-badge is-high">🍌 Score: {score} · Best: {best}</span>
        </div>
      </div>

      {phase === 'idle' && (
        <div className="rounded-2xl p-6 text-center bg-black/35 border border-amber-400/35 space-y-3">
          <div className="text-3xl">🍌 ⚡ 🧠</div>
          <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            45-Second PCM + PCB Banana Blitz!
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-md mx-auto">
            Consecutive right answers multiply points ×2, ×3, ×4 up to ×5! Instant concept recaps
            after every tap — earn real Vision Points!
          </p>
          <button
            type="button"
            onClick={start}
            className="text-sm px-6 py-3 rounded-xl font-black cursor-pointer"
            style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
          >
            🚀 START 45s BLITZ
          </button>
        </div>
      )}

      {phase === 'play' && (
        <div className="rounded-2xl p-4 sm:p-5 bg-black/40 border border-white/15 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="pt-chip">{cur.s}</span>
            <span className="text-xs font-bold text-amber-300">
              Combo Multiplier: ×{Math.min(5, streak + 1)}
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white m-0 leading-snug">{cur.q}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {cur.opts.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => pick(idx)}
                className="text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all hover:scale-[1.01] cursor-pointer"
                style={{
                  background: 'rgba(17, 35, 64, 0.9)',
                  border: '1.5px solid rgba(250, 204, 21, 0.35)',
                  color: '#F1F5FA',
                }}
              >
                <b className="text-[#FACC15] mr-1.5">{String.fromCharCode(65 + idx)}.</b> {opt}
              </button>
            ))}
          </div>
          {feedback && (
            <div className={`text-xs font-semibold px-3 py-2 rounded-xl ${feedback.ok ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35' : 'bg-rose-500/15 text-rose-300 border border-rose-400/35'}`}>
              {feedback.msg}
            </div>
          )}
        </div>
      )}

      {phase === 'over' && (
        <div className="space-y-3 text-center">
          <LooneyOutroBadge
            title={`TIME'S UP! · ${score} POINTS`}
            sub={score >= 100 ? "UNSTOPPABLE! Harsh Sir & Pola are cheering!" : 'Nice warm-up — hit Play Again to smash the record!'}
          />
          <button
            type="button"
            onClick={start}
            className="text-xs sm:text-sm px-5 py-2.5 rounded-xl font-black cursor-pointer"
            style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
          >
            ↻ Play Another 45s Round
          </button>
        </div>
      )}
    </div>
  )
}
