'use client'

import { useState } from 'react'
import { sfxBanana, sfxBoing, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── OPTICS RAY BENCH & IMAGE CHALLENGE GAME ───
   Live interactive ray diagram simulator for Class 10 & Class 12 Physics:
   adjust object distance |u| and focal length |f|, switch between Concave Mirror
   and Convex Lens, watch real-time rays bend and lock target Board missions! */

const MISSIONS = [
  {
    id: 'dentist',
    title: 'Dentist Magnified Virtual Mission',
    device: 'concave-mirror',
    desc: 'Place tooth closer than Focus F (|u| < f) on a Concave Mirror so image flips VIRTUAL, ERECT & >2× ENLARGED!',
    check: (dev, u, f, v, m) => dev === 'concave-mirror' && v > 0 && m >= 2.0,
  },
  {
    id: 'same-c',
    title: 'Precision Same-Size Real Image (u = 2f)',
    device: 'concave-mirror',
    desc: 'Position object right at Centre of Curvature (|u| = 2f) so v equals −2f and magnification |m| ≈ 1.0 Real Inverted!',
    check: (dev, u, f, v, m) => dev === 'concave-mirror' && v < 0 && Math.abs(Math.abs(m) - 1) <= 0.12,
  },
  {
    id: 'projector',
    title: 'Cinema Lens Projector (2× Real Inverted)',
    device: 'convex-lens',
    desc: 'Switch to Convex Lens and tune |u| between f and 2f so projector forms a Real, Inverted Image magnified 1.5× to 3.5×!',
    check: (dev, u, f, v, m) => dev === 'convex-lens' && v > 0 && m <= -1.5 && m >= -3.5,
  },
  {
    id: 'diminished',
    title: 'Rear-View Wide Field Image (Erect Diminished)',
    device: 'convex-mirror',
    desc: 'Select Convex Mirror and confirm image forms behind the mirror (Virtual, Erect, Diminished 0 < m < 1)!',
    check: (dev, u, f, v, m) => dev === 'convex-mirror' && v > 0 && m > 0 && m < 0.9,
  },
]

export default function OpticsRayGame({ onEarnXp }) {
  const [device, setDevice] = useState('concave-mirror')
  const [uMag, setUMag] = useState(30) // cm (object placed on left -> u = -uMag)
  const [fMag, setFMag] = useState(15) // cm
  const [mIdx, setMIdx] = useState(0)
  const [wins, setWins] = useState(0)
  const [verdict, setVerdict] = useState('')

  const mission = MISSIONS[mIdx]
  const u = -uMag
  const f = device === 'concave-mirror' ? -fMag : fMag

  let v = null
  let m = 0
  if (device === 'convex-lens') {
    const denom = 1 / f + 1 / u
    v = Math.abs(denom) < 1e-6 ? 9999 : 1 / denom
    m = v / u
  } else {
    const denom = 1 / f - 1 / u
    v = Math.abs(denom) < 1e-6 ? 9999 : 1 / denom
    m = -v / u
  }

  const atFocus = Math.abs(v) > 500
  const nature = atFocus
    ? 'Image at ∞ (Parallel Emergent Rays!)'
    : m > 0
      ? `Virtual & Erect (${Math.abs(m).toFixed(2)}×)`
      : `Real & Inverted (${Math.abs(m).toFixed(2)}×)`

  const verifyMission = () => {
    if (!atFocus && mission.check(device, u, fMag, v, m)) {
      sfxBanana()
      setWins((w) => w + 1)
      setVerdict(`🎯 OPTICAL LOCK! Exact match for "${mission.title}" (+20 XP)!`)
      onEarnXp?.(20, `Optics Mission: ${mission.id}`)
    } else {
      sfxSplatter()
      setVerdict(`Not yet! Check Device (${mission.device}) and watch v=${atFocus ? '∞' : `${v.toFixed(1)} cm`}, m=${m.toFixed(2)}×.`)
    }
  }

  // SVG coordinates: Optical center / Pole at X=260, Axis Y=115, scale = 3.2 px/cm
  const PX = 260
  const AY = 115
  const S = 3.0
  const objX = PX + u * S
  const imgXRaw = PX + (atFocus ? 220 : Math.max(-230, Math.min(230, v * S)))
  const imgH = atFocus ? 0 : Math.max(-72, Math.min(72, m * 36))

  return (
    <div className="space-y-3.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="phys"
          size={62}
          line={`Mission ${mIdx + 1}/${MISSIONS.length}: ${mission.desc}`}
        />
        <ComicBurst word={`🔭 Solved: ${wins}`} tone="zap" />
      </div>

      {/* Mission Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-amber-400/10 border border-amber-400/35">
        <span className="text-xs sm:text-sm font-bold text-amber-200">{mission.title}</span>
        <div className="flex gap-1.5">
          {MISSIONS.map((mi, idx) => (
            <button
              key={mi.id}
              type="button"
              onClick={() => { sfxBoing(); setMIdx(idx); setVerdict('') }}
              className={`pt-pill ${mIdx === idx ? 'is-on' : ''}`}
              style={{ padding: '0.25rem 0.6rem', fontSize: '0.72rem' }}
            >
              M{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Live Bench SVG */}
      <div className="rounded-2xl overflow-hidden bg-[#060E1B] border border-cyan-400/35 p-2">
        <svg viewBox="0 0 520 220" className="w-full h-auto block" role="img" aria-label="Interactive Optics Ray Diagram">
          {/* Principal Axis */}
          <line x1="16" y1={AY} x2="504" y2={AY} stroke="rgba(148,163,184,0.45)" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Mirror / Lens at Center X=260 */}
          {device === 'convex-lens' ? (
            <ellipse cx={PX} cy={AY} rx="7" ry="82" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="2.5" />
          ) : device === 'concave-mirror' ? (
            <path d={`M ${PX - 8} 32 Q ${PX + 16} ${AY} ${PX - 8} 198`} fill="none" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          ) : (
            <path d={`M ${PX + 8} 32 Q ${PX - 16} ${AY} ${PX + 8} 198`} fill="none" stroke="#34D399" strokeWidth="4" strokeLinecap="round" />
          )}

          {/* Focus Markers */}
          <circle cx={PX + f * S} cy={AY} r="3.5" fill="#FACC15" />
          <text x={PX + f * S - 4} y={AY + 14} fontSize="10" fill="#FACC15" fontWeight="700">F</text>
          <circle cx={PX - f * S} cy={AY} r="2.8" fill="rgba(250,204,21,0.45)" />

          {/* Object Arrow (Left) */}
          <line x1={objX} y1={AY} x2={objX} y2={AY - 36} stroke="#38BDF8" strokeWidth="3.5" />
          <polygon points={`${objX},${AY - 42} ${objX - 5},${AY - 33} ${objX + 5},${AY - 33}`} fill="#38BDF8" />
          <text x={objX - 18} y={AY - 46} fontSize="10" fill="#7DD3FC" fontWeight="700">u={u}</text>

          {/* Animated Optical Rays */}
          <line x1={objX} y1={AY - 36} x2={PX} y2={AY - 36} stroke="#FB7185" strokeWidth="1.8" />
          {!atFocus && (
            <>
              <line
                x1={PX}
                y1={AY - 36}
                x2={imgXRaw}
                y2={AY - imgH}
                stroke={v < 0 || (device === 'convex-lens' && v > 0) ? '#FB7185' : '#A78BFA'}
                strokeWidth="1.8"
                strokeDasharray={m > 0 ? '4 3' : undefined}
              />
              <line
                x1={objX}
                y1={AY - 36}
                x2={imgXRaw}
                y2={AY - imgH}
                stroke="#34D399"
                strokeWidth="1.5"
                strokeDasharray={m > 0 ? '4 3' : undefined}
              />
              {/* Image Arrow */}
              <line x1={imgXRaw} y1={AY} x2={imgXRaw} y2={AY - imgH} stroke="#FACC15" strokeWidth="3.2" strokeDasharray={m > 0 ? '4 2' : undefined} />
              <text x={imgXRaw - 20} y={imgH >= 0 ? AY - imgH - 8 : AY - imgH + 14} fontSize="10" fill="#FDE047" fontWeight="700">
                v={v.toFixed(1)}
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Controls + Readout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-black/35 border border-white/10 space-y-1.5">
          <span className="text-[11px] font-bold uppercase text-gray-400">Optical Device</span>
          <div className="flex flex-wrap gap-1">
            {[
              ['concave-mirror', 'Concave Mirror'],
              ['convex-lens', 'Convex Lens'],
              ['convex-mirror', 'Convex Mirror'],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => { sfxBoing(); setDevice(id); setVerdict('') }}
                className={`pt-pill ${device === id ? 'is-on' : ''}`}
                style={{ fontSize: '0.7rem', padding: '0.28rem 0.55rem' }}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <label className="p-3 rounded-xl bg-black/35 border border-white/10 grid gap-1 text-xs font-semibold text-gray-200">
          <span>Object |u| = <b>{uMag} cm</b></span>
          <input type="range" min="8" max="60" value={uMag} onChange={(e) => setUMag(Number(e.target.value))} />
          <span>Focal |f| = <b>{fMag} cm</b></span>
          <input type="range" min="10" max="25" value={fMag} onChange={(e) => setFMag(Number(e.target.value))} />
        </label>

        <div className="p-3 rounded-xl bg-black/35 border border-white/10 flex flex-col justify-between gap-2">
          <div className="text-xs text-gray-200 space-y-0.5">
            <div><b className="text-cyan-300">Image v:</b> {atFocus ? '∞ cm' : `${v.toFixed(1)} cm`}</div>
            <div><b className="text-amber-300">Nature:</b> {nature}</div>
          </div>
          <button
            type="button"
            onClick={verifyMission}
            className="w-full py-2 rounded-xl text-xs font-black cursor-pointer"
            style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
          >
            🎯 LOCK MISSION CHECK
          </button>
        </div>
      </div>

      {verdict && (
        <p className="text-xs font-bold px-3.5 py-2 rounded-xl bg-white/10 text-amber-200 m-0">{verdict}</p>
      )}
    </div>
  )
}
