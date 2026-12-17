'use client'

import { useEffect, useRef, useState } from 'react'
import { sfxBanana, sfxBoing, sfxZap } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── BOUNCING MOLECULES REACTION LAB ───
   Cartoon physics canvas showing real kinetic theory + chemical bonding:
   atoms have expressive eyes, bounce with squash-stretch, speed up with
   temperature (ACME Burner), and zap together into products when collision
   energy exceeds activation barrier! */

const REACTIONS = [
  {
    id: 'water',
    eq: '2H₂ + O₂ → 2H₂O',
    title: 'Water Maker',
    tip: 'Hydrogen (cyan) & Oxygen (red) zip faster as Temperature rises until collisions cross Activation Energy Ea and SNAP into H₂O!',
    ea: 460,
    left: { label: 'H', color: '#38BDF8', r: 13 },
    right: { label: 'O', color: '#F43F5E', r: 17 },
    prod: { label: 'H₂O', color: '#60A5FA', r: 21 },
  },
  {
    id: 'salt',
    eq: 'Na + Cl → Na⁺Cl⁻',
    title: 'Ionic Transfer',
    tip: 'Sodium tosses its 1 outer valence electron to hungry Chlorine → opposite + / − charges attract magnetically into a salty crystal bond!',
    ea: 360,
    left: { label: 'Na', color: '#FACC15', r: 16 },
    right: { label: 'Cl', color: '#4ADE80', r: 16 },
    prod: { label: 'NaCl', color: '#E2E8F0', r: 22 },
  },
  {
    id: 'neutral',
    eq: 'H⁺ + OH⁻ → H₂O',
    title: 'Acid-Base Hug',
    tip: 'Acid proton (H⁺) & Base hydroxide (OH⁻) collide fast — ZERO barrier! Instant neutralization heat released (ΔH = −57.3 kJ/mol).',
    ea: 300,
    left: { label: 'H⁺', color: '#FB7185', r: 13 },
    right: { label: 'OH⁻', color: '#818CF8', r: 17 },
    prod: { label: 'H₂O', color: '#38BDF8', r: 21 },
  },
  {
    id: 'haber',
    eq: 'N₂ + 3H₂ ⇌ 2NH₃',
    title: 'Haber Reactor',
    tip: 'Triple bond N≡N is stubborn! Crank Temperature or drop Iron Catalyst pill to lower Ea and fuse Nitrogen + Hydrogen into Ammonia!',
    ea: 620,
    left: { label: 'N', color: '#A78BFA', r: 17 },
    right: { label: 'H', color: '#22D3EE', r: 12 },
    prod: { label: 'NH₃', color: '#34D399', r: 21 },
  },
]

function makeParticles(rxn) {
  const list = []
  for (let i = 0; i < 12; i++) {
    const isLeft = i % 2 === 0
    const meta = isLeft ? rxn.left : rxn.right
    const a = Math.random() * Math.PI * 2
    list.push({
      id: Math.random(),
      kind: isLeft ? 'L' : 'R',
      label: meta.label,
      color: meta.color,
      r: meta.r,
      x: 40 + Math.random() * 440,
      y: 35 + Math.random() * 190,
      vx: Math.cos(a) * 1.9,
      vy: Math.sin(a) * 1.9,
      squash: 0,
      blink: Math.random() * 200,
    })
  }
  return list
}

export default function MoleculeLab({ onEarnXp }) {
  const [rxnIdx, setRxnIdx] = useState(0)
  const [temp, setTemp] = useState(520) // Kelvin
  const [catalyst, setCatalyst] = useState(false)
  const [formed, setFormed] = useState(0)
  const [sparks, setSparks] = useState(0)
  const [challengeSec, setChallengeSec] = useState(0)
  const [challengeGoal, setChallengeGoal] = useState(false)

  const canvasRef = useRef(null)
  const stateRef = useRef({ particles: makeParticles(REACTIONS[0]), bursts: [], temp: 520, catalyst: false, rxn: REACTIONS[0], challengeActive: false })

  useEffect(() => {
    stateRef.current.temp = temp
  }, [temp])

  useEffect(() => {
    stateRef.current.catalyst = catalyst
  }, [catalyst])

  const resetBeaker = (idx = rxnIdx) => {
    const rxn = REACTIONS[idx]
    stateRef.current.rxn = rxn
    stateRef.current.particles = makeParticles(rxn)
    stateRef.current.bursts = []
    setFormed(0)
    setChallengeGoal(false)
  }

  const switchRxn = (idx) => {
    sfxBoing()
    setRxnIdx(idx)
    resetBeaker(idx)
  }

  const addBatch = () => {
    sfxBoing()
    const rxn = stateRef.current.rxn
    const extra = makeParticles(rxn).slice(0, 6)
    stateRef.current.particles.push(...extra)
    if (stateRef.current.particles.length > 30) {
      stateRef.current.particles = stateRef.current.particles.slice(-30)
    }
  }

  const startChallenge = () => {
    sfxBanana()
    resetBeaker(rxnIdx)
    setChallengeSec(25)
    stateRef.current.challengeActive = true
  }

  useEffect(() => {
    if (challengeSec <= 0) {
      stateRef.current.challengeActive = false
      return
    }
    const id = setTimeout(() => setChallengeSec((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [challengeSec])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf = 0

    const W = 540
    const H = 260
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = W * dpr
    canvas.height = H * dpr

    const loop = () => {
      const st = stateRef.current
      const speedScale = Math.sqrt(st.temp / 320) * 1.15
      const effEa = st.catalyst ? st.rxn.ea * 0.65 : st.rxn.ea
      const ps = st.particles

      // Move & wall bounce
      for (const p of ps) {
        p.x += p.vx * speedScale
        p.y += p.vy * speedScale
        p.squash *= 0.85
        if (p.x < p.r + 10) { p.x = p.r + 10; p.vx = Math.abs(p.vx); p.squash = 0.28 }
        if (p.x > W - p.r - 10) { p.x = W - p.r - 10; p.vx = -Math.abs(p.vx); p.squash = 0.28 }
        if (p.y < p.r + 10) { p.y = p.r + 10; p.vy = Math.abs(p.vy); p.squash = 0.28 }
        if (p.y > H - p.r - 16) { p.y = H - p.r - 16; p.vy = -Math.abs(p.vy); p.squash = 0.28 }
      }

      // Collision & cartoon bond fusion!
      const toRemove = new Set()
      const toAdd = []
      for (let i = 0; i < ps.length; i++) {
        if (toRemove.has(i)) continue
        for (let j = i + 1; j < ps.length; j++) {
          if (toRemove.has(j)) continue
          const a = ps[i], b = ps[j]
          const dx = b.x - a.x, dy = b.y - a.y
          const dist = Math.hypot(dx, dy)
          const minD = a.r + b.r
          if (dist > 0 && dist < minD) {
            // Elastic bounce impulse
            const nx = dx / dist, ny = dy / dist
            const overlap = (minD - dist) * 0.5
            a.x -= nx * overlap; a.y -= ny * overlap
            b.x += nx * overlap; b.y += ny * overlap
            const dvx = a.vx - b.vx, dvy = a.vy - b.vy
            const dot = dvx * nx + dvy * ny
            if (dot > 0) {
              a.vx -= dot * nx; a.vy -= dot * ny
              b.vx += dot * nx; b.vy += dot * ny
              a.squash = 0.35; b.squash = 0.35
            }

            // Can complementary reactants bond into a product?
            const pair = (a.kind === 'L' && b.kind === 'R') || (a.kind === 'R' && b.kind === 'L')
            if (pair && st.temp >= effEa && Math.random() < 0.42) {
              toRemove.add(i)
              toRemove.add(j)
              const pr = st.rxn.prod
              toAdd.push({
                id: Math.random(),
                kind: 'P',
                label: pr.label,
                color: pr.color,
                r: pr.r,
                x: (a.x + b.x) / 2,
                y: (a.y + b.y) / 2,
                vx: (a.vx + b.vx) * 0.55 || 1.2,
                vy: (a.vy + b.vy) * 0.55 || -1.2,
                squash: 0.45,
                blink: 0,
              })
              st.bursts.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, text: '⚡ BOND!', life: 36 })
              setFormed((n) => {
                const nxt = n + 1
                if (st.challengeActive && nxt === 5) {
                  setChallengeGoal(true)
                  st.challengeActive = false
                  sfxBanana()
                  onEarnXp?.(25, 'Water/Molecule Fusion Challenge')
                }
                return nxt
              })
              setSparks((k) => k + 1)
              if (Math.random() < 0.35) sfxZap()
            }
          }
        }
      }

      if (toRemove.size) {
        st.particles = ps.filter((_, idx) => !toRemove.has(idx)).concat(toAdd)
      }

      // Draw
      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, W, H)

      // Dark glass beaker gradient reacting slightly to burner heat
      const heatAlpha = Math.max(0, (st.temp - 380) / 700) * 0.25
      const bg = ctx.createLinearGradient(0, 0, 0, H)
      bg.addColorStop(0, '#071224')
      bg.addColorStop(1, heatAlpha > 0.05 ? `rgba(190, 48, 22, ${heatAlpha + 0.12})` : '#0D1E3A')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      // Subtle beaker grid markings
      ctx.strokeStyle = 'rgba(226,236,248,0.06)'
      ctx.lineWidth = 1
      for (let y = 50; y < H - 15; y += 50) {
        ctx.beginPath(); ctx.moveTo(18, y); ctx.lineTo(W - 18, y); ctx.stroke()
      }

      // Catalyst particles shimmer if enabled
      if (st.catalyst) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.12)'
        ctx.fillRect(0, H - 20, W, 20)
        ctx.fillStyle = '#FDE047'
        ctx.font = 'bold 11px sans-serif'
        ctx.fillText('✨ IRON / SURFACE CATALYST ACTIVE (LOWER Eₐ)', 18, H - 6)
      }

      // Cartoon molecules with squash & eyes
      const frame = performance.now() * 0.015
      for (const p of st.particles) {
        ctx.save()
        ctx.translate(p.x, p.y)
        const sx = 1 + p.squash
        const sy = 1 - p.squash * 0.7
        ctx.scale(sx, sy)

        // Outer cartoon glow + body
        ctx.beginPath()
        ctx.arc(0, 0, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
        ctx.lineWidth = 2.5
        ctx.strokeStyle = p.kind === 'P' ? '#FACC15' : '#091529'
        ctx.stroke()

        // Cute eyes above label
        const eyeY = -p.r * 0.24
        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.arc(-p.r * 0.28, eyeY, Math.max(2.6, p.r * 0.22), 0, Math.PI * 2)
        ctx.arc(p.r * 0.28, eyeY, Math.max(2.6, p.r * 0.22), 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#0F172A'
        ctx.beginPath()
        ctx.arc(-p.r * 0.26, eyeY, Math.max(1.3, p.r * 0.11), 0, Math.PI * 2)
        ctx.arc(p.r * 0.30, eyeY, Math.max(1.3, p.r * 0.11), 0, Math.PI * 2)
        ctx.fill()

        // Formula text cleanly inside
        ctx.fillStyle = '#060E1B'
        ctx.font = `900 ${p.r > 18 ? 10 : 11}px sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(p.label, 0, p.r * 0.28)
        ctx.restore()
      }

      // Comic reaction starbursts
      st.bursts = st.bursts.filter((b) => {
        b.life -= 1
        b.y -= 0.7
        ctx.save()
        ctx.globalAlpha = Math.max(0, b.life / 36)
        ctx.font = '900 13px sans-serif'
        ctx.fillStyle = '#FACC15'
        ctx.strokeStyle = '#713F12'
        ctx.lineWidth = 3
        ctx.strokeText(b.text, b.x - 24, b.y)
        ctx.fillText(b.text, b.x - 24, b.y)
        ctx.restore()
        return b.life > 0
      })

      ctx.restore()
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const rxn = REACTIONS[rxnIdx]
  const effBarrier = Math.round(catalyst ? rxn.ea * 0.65 : rxn.ea)
  const bondingLive = temp >= effBarrier

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="chem"
          size={62}
          line={
            challengeGoal
              ? 'KABOOM! 5 Molecules Bonded — +25 Bananas Earned!'
              : bondingLive
                ? `Reaction LIVE! Molecules jumping fast above Eₐ (${effBarrier} K)!`
                : `Too chilly! Crank ACME Heat ≥ ${effBarrier} K or drop Catalyst!`
          }
        />
        <div className="flex flex-wrap items-center gap-2">
          {challengeSec > 0 && !challengeGoal && (
            <ComicBurst word={`⏱ ${challengeSec}s · ${formed}/5`} tone="zap" />
          )}
          {challengeGoal && <ComicBurst word="🎉 BOND MASTER +25!" tone="cake" />}
          <span className="pt-score-badge is-high">⚡ Bonded: {formed} · Sparks: {sparks}</span>
        </div>
      </div>

      {/* Reaction Selector */}
      <div className="flex flex-wrap gap-1.5">
        {REACTIONS.map((r, idx) => (
          <button
            key={r.id}
            type="button"
            onClick={() => switchRxn(idx)}
            className={`pt-pill ${rxnIdx === idx ? 'is-on' : ''}`}
          >
            {r.title}: {r.eq}
          </button>
        ))}
      </div>

      {/* Animated Canvas Beaker */}
      <div
        className="rounded-2xl overflow-hidden border-2 relative"
        style={{
          borderColor: bondingLive ? 'rgba(250, 204, 21, 0.7)' : 'rgba(56, 189, 248, 0.45)',
          boxShadow: bondingLive ? '0 0 28px rgba(250, 204, 21, 0.16)' : 'none',
        }}
      >
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '540 / 260' }} />
      </div>

      {/* Interactive Sliders & Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center bg-black/35 p-3 rounded-2xl border border-white/10">
        <div className="sm:col-span-6 space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-amber-300">🔥 ACME Burner Heat: {temp} K</span>
            <span className={bondingLive ? 'text-emerald-300' : 'text-gray-400'}>
              Eₐ Needed: {effBarrier} K
            </span>
          </div>
          <input
            type="range"
            min="220"
            max="880"
            step="10"
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="w-full accent-[#FACC15] cursor-pointer"
          />
        </div>
        <div className="sm:col-span-6 flex flex-wrap gap-1.5 justify-end">
          <button
            type="button"
            onClick={() => { sfxBoing(); setCatalyst((v) => !v) }}
            className="text-xs px-3 py-2 rounded-xl font-bold"
            style={{
              background: catalyst ? 'rgba(250,204,21,0.22)' : 'rgba(255,255,255,0.08)',
              border: `1px solid ${catalyst ? '#FACC15' : 'rgba(255,255,255,0.16)'}`,
              color: catalyst ? '#FEF08A' : 'var(--bone)',
            }}
          >
            {catalyst ? '✨ Catalyst ON' : '+ Catalyst'}
          </button>
          <button
            type="button"
            onClick={addBatch}
            className="text-xs px-3 py-2 rounded-xl font-bold bg-sky-400/20 text-sky-200 border border-sky-400/40"
          >
            + Drop Atoms
          </button>
          <button
            type="button"
            onClick={startChallenge}
            className="text-xs px-3 py-2 rounded-xl font-bold"
            style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
          >
            🎮 25s Fusion Game
          </button>
        </div>
      </div>

      {/* Surinder Sir Concept Note */}
      <div className="rounded-xl p-3 bg-[#FDF9EC] text-[#1B3B82] border border-[#E2D5B5] border-l-4 border-l-[#B8322E]">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#B8322E]">
          🧪 Why Molecules Jump &amp; Bond ({rxn.eq})
        </div>
        <p className="text-sm sm:text-base m-0 mt-0.5" style={{ fontFamily: 'var(--font-pen)' }}>
          {rxn.tip}
        </p>
      </div>
    </div>
  )
}
