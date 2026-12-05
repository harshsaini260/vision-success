'use client'

import { useEffect, useRef, useState } from 'react'
import { sfxBanana, sfxBoing, sfxSplatter, sfxZap } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── LOONEY ACME PHYSICS LAB ───
   1. ACME Spring Projectile Cannon: tune angle θ (15–75°) & launch velocity u,
      fire the goggled capsule through the floating Bullseye Hoop! Shows
      complementary angles (30° & 60°) hitting the same spot!
   2. Series vs Parallel Bulb Trap: proves why a 40W bulb glows BRIGHTER
      in Series (P = I²R) while 100W wins in Parallel (P = V²/R)! */

export default function PhysicsAcmeLab({ onEarnXp }) {
  const [mode, setMode] = useState('cannon') // 'cannon' | 'bulb'
  const [angle, setAngle] = useState(45)
  const [speed, setSpeed] = useState(24)
  const [targetX, setTargetX] = useState(56) // metres
  const [hits, setHits] = useState(0)
  const [lastMsg, setLastMsg] = useState('Set θ & u, then fire through the golden Bullseye Hoop!')
  const [circuit, setCircuit] = useState('series') // 'series' | 'parallel'

  const canvasRef = useRef(null)
  const animRef = useRef({ active: false, t: 0, angle: 45, speed: 24, trail: [], hit: false, burstLife: 0, burstText: '' })

  const g = 9.8
  const rad = (angle * Math.PI) / 180
  const maxRange = ((speed * speed) * Math.sin(2 * rad)) / g
  const maxHeight = ((speed * speed) * Math.sin(rad) ** 2) / (2 * g)
  const flightT = (2 * speed * Math.sin(rad)) / g

  const fire = () => {
    sfxBoing()
    const currentRad = (angle * Math.PI) / 180
    const rEst = ((speed * speed) * Math.sin(2 * currentRad)) / g
    const diff = Math.abs(rEst - targetX)
    const isHit = diff <= 4.5
    animRef.current = {
      active: true,
      t: 0,
      angle,
      speed,
      trail: [],
      hit: isHit,
      burstLife: 0,
      burstText: isHit ? '🎯 BULLSEYE!' : rEst < targetX ? '💨 SHORT!' : '☁️ OVERSHOT!',
    }
    setLastMsg(
      isHit
        ? `DIRECT HIT! Range = ${rEst.toFixed(1)}m landed inside ${targetX}m hoop!`
        : `Landed at ${rEst.toFixed(1)}m (Target: ${targetX}m) — adjust θ toward 45° or tweak u!`,
    )
  }

  const moveTarget = () => {
    sfxZap()
    setTargetX(34 + Math.floor(Math.random() * 44))
  }

  useEffect(() => {
    if (mode !== 'cannon') return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf = 0

    const W = 540
    const H = 240
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = W * dpr
    canvas.height = H * dpr

    const originX = 44
    const groundY = H - 28
    const scaleM = 4.6 // pixels per metre

    const loop = () => {
      const a = animRef.current
      if (a.active) {
        a.t += 0.065
        const rRad = (a.angle * Math.PI) / 180
        const xM = a.speed * Math.cos(rRad) * a.t
        const yM = a.speed * Math.sin(rRad) * a.t - 0.5 * g * a.t * a.t
        const px = originX + xM * scaleM
        const py = groundY - yM * scaleM
        a.trail.push([px, py])
        if (yM < 0) {
          a.active = false
          a.burstLife = 42
          if (a.hit) {
            sfxBanana()
            setHits((h) => h + 1)
            onEarnXp?.(15, 'ACME Projectile Bullseye')
          } else {
            sfxSplatter()
          }
        }
      }
      if (a.burstLife > 0) a.burstLife -= 1

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, W, H)

      // Night desert canyon backdrop
      const grad = ctx.createLinearGradient(0, 0, 0, H)
      grad.addColorStop(0, '#091529')
      grad.addColorStop(1, '#12274B')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, W, H)

      // Ground
      ctx.fillStyle = '#B45309'
      ctx.fillRect(0, groundY, W, H - groundY)
      ctx.strokeStyle = '#FACC15'
      ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke()

      // Live Ghost Preview Parabola
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.28)'
      ctx.setLineDash([4, 4])
      ctx.beginPath()
      const totalPreviewT = flightT
      for (let k = 0; k <= 36; k++) {
        const tk = (k / 36) * totalPreviewT
        const gx = originX + speed * Math.cos(rad) * tk * scaleM
        const gy = groundY - (speed * Math.sin(rad) * tk - 0.5 * g * tk * tk) * scaleM
        if (k === 0) ctx.moveTo(gx, gy)
        else ctx.lineTo(gx, gy)
      }
      ctx.stroke()
      ctx.setLineDash([])

      // Target Bullseye Hoop
      const tx = originX + targetX * scaleM
      ctx.fillStyle = 'rgba(250, 204, 21, 0.2)'
      ctx.fillRect(tx - 16, groundY - 8, 32, 8)
      ctx.strokeStyle = '#FACC15'
      ctx.lineWidth = 3
      ctx.beginPath(); ctx.ellipse(tx, groundY - 6, 18, 6, 0, 0, Math.PI * 2); ctx.stroke()
      ctx.fillStyle = '#FEF08A'
      ctx.font = 'bold 10px sans-serif'
      ctx.fillText(`🎯 ${targetX}m`, tx - 16, groundY + 18)

      // Fired Trail & Goggled Capsule
      if (a.trail.length > 1) {
        ctx.strokeStyle = '#38BDF8'
        ctx.lineWidth = 2.5
        ctx.beginPath()
        a.trail.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
        ctx.stroke()
        const [lx, ly] = a.trail[a.trail.length - 1]
        ctx.beginPath()
        ctx.arc(lx, Math.min(groundY - 4, ly), 9, 0, Math.PI * 2)
        ctx.fillStyle = '#FACC15'
        ctx.fill()
        ctx.strokeStyle = '#422006'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // ACME Spring Cannon Barrel
      ctx.save()
      ctx.translate(originX, groundY - 4)
      ctx.rotate(-rad)
      ctx.fillStyle = '#1E293B'
      ctx.strokeStyle = '#FACC15'
      ctx.lineWidth = 2
      ctx.fillRect(0, -8, 32, 16)
      ctx.strokeRect(0, -8, 32, 16)
      ctx.restore()
      ctx.fillStyle = '#475569'
      ctx.beginPath(); ctx.arc(originX, groundY - 2, 10, 0, Math.PI * 2); ctx.fill()

      // Impact comic burst
      if (a.burstLife > 0 && a.trail.length) {
        const [bx] = a.trail[a.trail.length - 1]
        ctx.font = '900 14px sans-serif'
        ctx.fillStyle = a.hit ? '#4ADE80' : '#FB7185'
        ctx.fillText(a.burstText, Math.min(W - 95, Math.max(12, bx - 30)), groundY - 36)
      }

      ctx.restore()
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [mode, angle, speed, targetX, rad, flightT])

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="phys"
          size={62}
          line={
            mode === 'cannon'
              ? lastMsg
              : circuit === 'series'
                ? 'Series Trap Solved! Low Wattage = Higher Resistance = Brighter (P = I²R)!'
                : 'Parallel Win! Both get Full Voltage V, so 100W shines BRIGHTEST (P = V²/R)!'
          }
        />
        <div className="flex gap-1.5">
          <button type="button" onClick={() => { sfxBoing(); setMode('cannon') }} className={`pt-pill ${mode === 'cannon' ? 'is-on' : ''}`}>
            🚀 ACME Cannon
          </button>
          <button type="button" onClick={() => { sfxBoing(); setMode('bulb') }} className={`pt-pill ${mode === 'bulb' ? 'is-on' : ''}`}>
            💡 Series/Parallel Trap
          </button>
        </div>
      </div>

      {mode === 'cannon' ? (
        <div className="space-y-3">
          <div className="rounded-2xl overflow-hidden border-2 border-amber-400/45">
            <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '540 / 240' }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-black/35 p-3 rounded-2xl border border-white/10">
            <div className="sm:col-span-4 space-y-1">
              <div className="text-xs font-semibold text-amber-200">Angle θ: {angle}° {(angle === 30 || angle === 60) ? '(Complementary!)' : angle === 45 ? '(Max Range!)' : ''}</div>
              <input type="range" min="15" max="75" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-[#FACC15]" />
            </div>
            <div className="sm:col-span-4 space-y-1">
              <div className="text-xs font-semibold text-sky-200">Launch u: {speed} m/s</div>
              <input type="range" min="14" max="32" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="w-full accent-[#38BDF8]" />
            </div>
            <div className="sm:col-span-4 flex flex-wrap gap-1.5 justify-end">
              <button
                type="button"
                onClick={fire}
                className="text-xs px-4 py-2.5 rounded-xl font-black cursor-pointer"
                style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
              >
                💥 FIRE!
              </button>
              <button
                type="button"
                onClick={moveTarget}
                className="text-xs px-3 py-2.5 rounded-xl font-semibold bg-white/10 text-white border border-white/15"
              >
                🎯 New Hoop
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="pt-chip">Range R = {maxRange.toFixed(1)} m</span>
            <span className="pt-chip pt-chip--topic">Peak Height H = {maxHeight.toFixed(1)} m</span>
            <span className="pt-chip">Time T = {flightT.toFixed(2)} s</span>
            <span className="pt-score-badge is-high">🏆 Bullseyes: {hits}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-3 bg-black/35 p-4 rounded-2xl border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button type="button" onClick={() => { sfxZap(); setCircuit('series') }} className={`pt-pill ${circuit === 'series' ? 'is-on' : ''}`}>
                🔗 Series Connection
              </button>
              <button type="button" onClick={() => { sfxZap(); setCircuit('parallel') }} className={`pt-pill ${circuit === 'parallel' ? 'is-on' : ''}`}>
                ⚡ Parallel Home Mains
              </button>
            </div>
            <ComicBurst word={circuit === 'series' ? '40W WINS!' : '100W WINS!'} tone="gold" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {[
              { w: '40W Bulb', r: 'High R (1210 Ω)', glow: circuit === 'series' },
              { w: '100W Bulb', r: 'Low R (484 Ω)', glow: circuit === 'parallel' },
            ].map((b) => (
              <div
                key={b.w}
                className="rounded-2xl p-4 text-center transition-all duration-300"
                style={{
                  background: b.glow ? 'radial-gradient(circle, rgba(250,204,21,0.34), rgba(13,27,50,0.85))' : 'rgba(6,14,27,0.75)',
                  border: `2px solid ${b.glow ? '#FACC15' : 'rgba(226,236,248,0.12)'}`,
                  boxShadow: b.glow ? '0 0 36px rgba(250,204,21,0.28)' : 'none',
                }}
              >
                <div className="text-4xl mb-1" style={{ filter: b.glow ? 'drop-shadow(0 0 12px #FACC15)' : 'grayscale(0.75) opacity(0.55)' }}>
                  💡
                </div>
                <div className="text-sm font-bold text-white">{b.w} · {b.r}</div>
                <div className={`text-xs font-bold mt-1 ${b.glow ? 'text-[#FEF08A]' : 'text-gray-400'}`}>
                  {b.glow ? '🌟 GLOWING SUPER BRIGHT!' : 'Flickering Dim'}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl p-3 bg-[#FDF9EC] text-[#1B3B82] border border-[#E2D5B5] border-l-4 border-l-[#B8322E]">
            <p className="text-sm sm:text-base m-0" style={{ fontFamily: 'var(--font-pen)' }}>
              {circuit === 'series'
                ? 'In SERIES, same current I passes through both! Since P_consumed = I²R and lower wattage (40W) has HIGHER resistance R = V²/P_rated, the 40W bulb steals more voltage & glows BRIGHTER!'
                : 'In PARALLEL (our home wiring!), both bulbs get FULL 220V! Since P_consumed = V²/R, lower R (the 100W bulb) draws more current and blasts BRIGHTER!'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
