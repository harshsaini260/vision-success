'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  COMPOUND_NODES,
  DISTINGUISH_TESTS,
  FAMOUS_CONVERSIONS,
  NAME_REACTIONS,
  REACTION_EDGES,
  findSynthesisPath,
} from '@/lib/notes/organicRoadmap'
import { sfxBoing, sfxChime, sfxPop } from '@/lib/sfx'
import './portal.css'

/* ─── INTERACTIVE ORGANIC CHEMISTRY MASTER HIGHWAY ───
   Lets students pick ANY starting compound (e.g. Alkane, Alkene, Benzene,
   Phenol, Aniline) and trace the exact reagent pathway to ANY target compound,
   paired with Board Name Reactions, Step-Up/Down ladders & Distinction Tests. */

const CATS = ['All', 'Step-Up (+1C / ×2C)', 'Step-Down (−1C)', 'Carbonyl', 'Acid & Halide', 'Aromatic / Phenol', 'Amine / Diazonium']

export default function OrganicRoadmap({
  previewOnly = false,
  onLaunchLab = null,
  onOpenSignIn = null,
}) {
  const [fromId, setFromId] = useState('alkane')
  const [toId, setToId] = useState('acid')
  const [pickTarget, setPickTarget] = useState('to') // 'from' | 'to'
  const [tab, setTab] = useState('finder') // 'finder' | 'presets' | 'names' | 'tests'
  const [nameCat, setNameCat] = useState('All')

  const nodeMap = useMemo(() => {
    const m = {}
    for (const n of COMPOUND_NODES) m[n.id] = n
    return m
  }, [])

  const route = useMemo(() => findSynthesisPath(fromId, toId), [fromId, toId])
  const routeEdgeSet = useMemo(() => {
    const s = new Set()
    if (Array.isArray(route)) {
      for (const e of route) s.add(`${e.from}->${e.to}`)
    }
    return s
  }, [route])
  const routeNodeSet = useMemo(() => {
    const s = new Set([fromId, toId])
    if (Array.isArray(route)) {
      for (const e of route) {
        s.add(e.from)
        s.add(e.to)
      }
    }
    return s
  }, [fromId, toId, route])

  const tapNode = (id) => {
    sfxPop()
    if (pickTarget === 'from') {
      setFromId(id)
      setPickTarget('to')
    } else {
      if (id === fromId) {
        setPickTarget('from')
      } else {
        setToId(id)
      }
    }
  }

  const swapPair = () => {
    sfxBoing()
    setFromId(toId)
    setToId(fromId)
  }

  const applyPreset = (p) => {
    sfxChime()
    setFromId(p.path[0])
    setToId(p.path[p.path.length - 1])
    setTab('finder')
  }

  const filteredNames = useMemo(
    () => (nameCat === 'All' ? NAME_REACTIONS : NAME_REACTIONS.filter((r) => r.cat === nameCat)),
    [nameCat],
  )

  return (
    <section
      id="organic-highway"
      className="pt-paper-sheet"
      data-ink="royal"
      aria-label="Connected Organic Chemistry Reaction Highway"
    >
      <header className="pt-paper-head">
        <div>
          <span className="pt-paper-meta">
            🧬 Connected Organic Superhighway · Class 10 → 11 → 12 → JEE / NEET
          </span>
          <h3>Connect Every Organic Compound — From Methane to Benzene &amp; Dyes</h3>
          <p className="pt-paper-sub">
            Tap any Start &amp; Target molecule below to trace live reagents, +1C/−1C ladders, Mechanisms &amp; Board Traps!
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
          {onLaunchLab ? (
            <button
              type="button"
              onClick={() => { sfxBoing(); onLaunchLab('organic') }}
              className="pt-cozy-btn-gold"
              style={{ fontSize: '0.74rem', padding: '0.45rem 0.85rem' }}
            >
              🧪 Play Organic Compound Chef →
            </button>
          ) : (
            <Link
              href="/playground?lab=organic"
              className="pt-cozy-btn-gold"
              style={{ fontSize: '0.74rem', padding: '0.45rem 0.85rem' }}
            >
              🧪 Play Organic Chef Game →
            </Link>
          )}
        </div>
      </header>

      {/* Mode Switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.85rem' }}>
        {[
          ['finder', '🗺 Interactive Compound Pathfinder'],
          ['presets', `🏆 Iconic Board Conversions (${FAMOUS_CONVERSIONS.length})`],
          ['names', `📖 Name Reactions (${NAME_REACTIONS.length})`],
          ['tests', `🧪 Distinguish Tests (${DISTINGUISH_TESTS.length})`],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => { sfxPop(); setTab(id) }}
            style={{
              padding: '0.42rem 0.82rem',
              borderRadius: '99px',
              font: '700 0.74rem/1.2 var(--font-ui)',
              cursor: 'pointer',
              background: tab === id ? '#1B3B82' : 'rgba(27,59,130,0.08)',
              color: tab === id ? '#FDF9EC' : '#1B3B82',
              border: '1.5px solid rgba(27,59,130,0.28)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'finder' && (
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          {/* Controls */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '0.6rem',
              padding: '0.75rem',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.82)',
              border: '1.5px solid rgba(27,59,130,0.22)',
            }}
          >
            <label style={{ display: 'grid', gap: '0.22rem', font: '700 0.72rem/1.2 var(--font-ui)', color: '#1B3B82' }}>
              <span>1. Starting Compound ({pickTarget === 'from' ? 'Click any node on map' : 'START'})</span>
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                <select
                  value={fromId}
                  onChange={(e) => { sfxPop(); setFromId(e.target.value) }}
                  style={{
                    flex: 1,
                    padding: '0.42rem 0.5rem',
                    borderRadius: '8px',
                    border: pickTarget === 'from' ? '2px solid #D97706' : '1px solid rgba(27,59,130,0.28)',
                    background: '#FDF9EC',
                    color: '#16243E',
                    font: '700 0.78rem/1.2 var(--font-ui)',
                  }}
                >
                  {COMPOUND_NODES.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.label} ({n.formula}) — {n.lane === 'aromatic' ? 'Aromatic' : 'Aliphatic'}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setPickTarget('from')}
                  title="Pick start on map"
                  style={{
                    padding: '0 0.5rem',
                    borderRadius: '8px',
                    background: pickTarget === 'from' ? '#D97706' : 'rgba(27,59,130,0.1)',
                    color: pickTarget === 'from' ? '#fff' : '#1B3B82',
                    font: '700 0.7rem/1 var(--font-ui)',
                    cursor: 'pointer',
                  }}
                >
                  Pick
                </button>
              </div>
            </label>

            <label style={{ display: 'grid', gap: '0.22rem', font: '700 0.72rem/1.2 var(--font-ui)', color: '#B8322E' }}>
              <span>2. Target Compound ({pickTarget === 'to' ? 'Click any node on map' : 'GOAL'})</span>
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                <select
                  value={toId}
                  onChange={(e) => { sfxPop(); setToId(e.target.value) }}
                  style={{
                    flex: 1,
                    padding: '0.42rem 0.5rem',
                    borderRadius: '8px',
                    border: pickTarget === 'to' ? '2px solid #B8322E' : '1px solid rgba(27,59,130,0.28)',
                    background: '#FDF9EC',
                    color: '#16243E',
                    font: '700 0.78rem/1.2 var(--font-ui)',
                  }}
                >
                  {COMPOUND_NODES.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.label} ({n.formula}) — {n.lane === 'aromatic' ? 'Aromatic' : 'Aliphatic'}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={swapPair}
                  title="Reverse conversion direction"
                  style={{
                    padding: '0 0.65rem',
                    borderRadius: '8px',
                    background: '#1B3B82',
                    color: '#FDF9EC',
                    font: '700 0.74rem/1 var(--font-ui)',
                    cursor: 'pointer',
                  }}
                >
                  ⇄ Reverse
                </button>
              </div>
            </label>
          </div>

          {/* Connected SVG Metro Map */}
          <figure
            style={{
              margin: 0,
              padding: '0.65rem',
              borderRadius: '14px',
              background: 'rgba(255,255,255,0.88)',
              border: '1.5px dashed rgba(27,59,130,0.34)',
              overflowX: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', font: '700 0.68rem/1.2 var(--font-ui)', color: '#475569' }}>
              <span>🟦 ALIPHATIC LANE (Top) &nbsp;·&nbsp; 🟪 AROMATIC LANE (Bottom) &nbsp;·&nbsp; ✨ Gold Glow = Active Conversion Route</span>
              <span style={{ color: '#B8322E' }}>Tap any box to switch {pickTarget === 'from' ? 'START' : 'TARGET'}</span>
            </div>
            <svg
              viewBox="0 0 564 412"
              style={{ width: '100%', minWidth: '480px', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Interactive Organic Chemistry Metro Map connecting 23 functional groups"
            >
              {/* Subtle lane dividers */}
              <rect x="6" y="8" width="552" height="212" rx="12" fill="rgba(27,59,130,0.035)" stroke="rgba(27,59,130,0.12)" />
              <text x="16" y="23" fontSize="8.5" fontWeight="700" fill="#1B3B82">ALIPHATIC HIGHWAY</text>
              <rect x="6" y="226" width="552" height="178" rx="12" fill="rgba(184,50,46,0.035)" stroke="rgba(184,50,46,0.14)" />
              <text x="16" y="241" fontSize="8.5" fontWeight="700" fill="#B8322E">AROMATIC &amp; DIAZONIUM HIGHWAY</text>

              {/* Edges */}
              {REACTION_EDGES.map((e) => {
                const a = nodeMap[e.from]
                const b = nodeMap[e.to]
                if (!a || !b) return null
                const active = routeEdgeSet.has(`${e.from}->${e.to}`)
                return (
                  <line
                    key={`${e.from}-${e.to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={active ? '#D97706' : 'rgba(27,59,130,0.2)'}
                    strokeWidth={active ? 3.6 : 1.3}
                    strokeDasharray={active ? undefined : '3 2'}
                  />
                )
              })}

              {/* Clickable Functional Group Nodes */}
              {COMPOUND_NODES.map((n) => {
                const isStart = n.id === fromId
                const isGoal = n.id === toId
                const onPath = routeNodeSet.has(n.id)
                return (
                  <g
                    key={n.id}
                    onClick={() => tapNode(n.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={n.x - 42}
                      y={n.y - 16}
                      width="84"
                      height="32"
                      rx="8"
                      fill={isStart ? '#1B3B82' : isGoal ? '#B8322E' : onPath ? '#FEF08A' : '#FDF9EC'}
                      stroke={isStart || isGoal ? '#F59E0B' : onPath ? '#D97706' : n.color}
                      strokeWidth={isStart || isGoal || onPath ? 2.4 : 1.4}
                    />
                    <text
                      x={n.x}
                      y={n.y - 2}
                      textAnchor="middle"
                      fontSize="8.2"
                      fontWeight="800"
                      fill={isStart || isGoal ? '#FDF9EC' : '#16243E'}
                    >
                      {n.label}
                    </text>
                    <text
                      x={n.x}
                      y={n.y + 9}
                      textAnchor="middle"
                      fontSize="7.4"
                      fontWeight="700"
                      fill={isStart || isGoal ? '#FDE68A' : n.color}
                    >
                      {n.formula}
                    </text>
                    {isStart && (
                      <text x={n.x} y={n.y - 19} textAnchor="middle" fontSize="7" fontWeight="900" fill="#1B3B82">
                        START
                      </text>
                    )}
                    {isGoal && (
                      <text x={n.x} y={n.y - 19} textAnchor="middle" fontSize="7" fontWeight="900" fill="#B8322E">
                        TARGET
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>
          </figure>

          {/* Computed Step-by-Step Synthesis Sequence */}
          <div style={{ display: 'grid', gap: '0.55rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
              <b style={{ font: '800 0.78rem/1.2 var(--font-ui)', color: '#B8322E', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                ⚡ Live Reaction Route ({nodeMap[fromId]?.label} → {nodeMap[toId]?.label})
              </b>
              {Array.isArray(route) && route.length > 0 && (
                <span style={{ font: '700 0.74rem/1 var(--font-ui)', color: '#15803D', background: 'rgba(21,128,61,0.1)', padding: '0.26rem 0.65rem', borderRadius: '99px' }}>
                  ✓ {route.length}-Step Connected Path
                </span>
              )}
            </div>

            {fromId === toId ? (
              <p style={{ margin: 0, font: '600 0.86rem/1.4 var(--font-ui)', color: '#475569' }}>
                Select a different Target compound above (or tap on the map) to trace a multi-step synthesis chain!
              </p>
            ) : route === null ? (
              <p style={{ margin: 0, font: '600 0.86rem/1.4 var(--font-ui)', color: '#B8322E' }}>
                Try starting from Benzene / Diazonium for Aromatic routes or Alkane / Alcohol for Aliphatic conversions!
              </p>
            ) : (
              <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: '0.5rem' }}>
                {route.map((step, i) => {
                  const lockedStep = previewOnly && i >= 2
                  const a = nodeMap[step.from]
                  const b = nodeMap[step.to]
                  return (
                    <li
                      key={`${step.from}-${step.to}-${i}`}
                      style={{
                        padding: '0.7rem 0.85rem',
                        borderRadius: '11px',
                        background: lockedStep ? 'rgba(184,50,46,0.06)' : 'rgba(255,255,255,0.88)',
                        border: lockedStep ? '1.5px dashed rgba(184,50,46,0.35)' : '1.5px solid rgba(27,59,130,0.2)',
                        borderLeft: `4px solid ${lockedStep ? '#B8322E' : '#15803D'}`,
                        display: 'grid',
                        gap: '0.25rem',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ font: '800 0.78rem/1.2 var(--font-ui)', color: '#1B3B82' }}>
                          Step {i + 1}: {a?.label} ({a?.formula}) → {b?.label} ({b?.formula})
                        </span>
                        <span style={{ font: '700 0.68rem/1 var(--font-ui)', padding: '0.2rem 0.55rem', borderRadius: '99px', background: 'rgba(217,119,6,0.16)', color: '#92400E' }}>
                          {step.name} · {step.delta}
                        </span>
                      </div>
                      {lockedStep ? (
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.15rem' }}>
                          <span style={{ font: '600 0.8rem/1.35 var(--font-ui)', color: '#B8322E' }}>
                            🔒 Steps 3+ reagent chain &amp; Examiner Trap unlock inside Scholar Portal
                          </span>
                          {onOpenSignIn && (
                            <button type="button" onClick={onOpenSignIn} className="pt-cozy-btn-ink" style={{ fontSize: '0.7rem', padding: '0.3rem 0.65rem' }}>
                              🔑 Unlock Full Chain
                            </button>
                          )}
                        </div>
                      ) : (
                        <>
                          <div style={{ font: '400 1.08rem/1.35 var(--font-pen)', color: '#15803D' }}>
                            Reagent: <b>{step.reagent}</b> ({step.cond})
                          </div>
                          <div style={{ font: '500 0.78rem/1.35 var(--font-ui)', color: '#B8322E' }}>
                            ★ Board Trap: {step.trap}
                          </div>
                        </>
                      )}
                    </li>
                  )
                })}
              </ol>
            )}
          </div>
        </div>
      )}

      {tab === 'presets' && (
        <div style={{ display: 'grid', gap: '0.6rem' }}>
          {FAMOUS_CONVERSIONS.map((p, idx) => {
            const locked = previewOnly && idx >= 3
            return (
              <div
                key={p.id}
                style={{
                  padding: '0.8rem 0.9rem',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.88)',
                  border: '1.5px solid rgba(27,59,130,0.22)',
                  display: 'grid',
                  gap: '0.3rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <b style={{ font: '800 0.84rem/1.25 var(--font-ui)', color: '#1B3B82' }}>{p.title}</b>
                  <span style={{ font: '700 0.68rem/1 var(--font-ui)', color: '#B8322E' }}>{p.level}</span>
                </div>
                {locked ? (
                  <p style={{ margin: 0, font: '600 0.78rem/1.4 var(--font-ui)', color: '#B8322E' }}>
                    🔒 Sign in with Student/Parent Login ID to view complete step-by-step reagents &amp; aromatic conversions.
                  </p>
                ) : (
                  <>
                    <div style={{ font: '400 1.06rem/1.4 var(--font-pen)', color: '#16243E' }}>{p.summary}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ font: '500 0.76rem/1.35 var(--font-ui)', color: '#15803D' }}>🎯 {p.boardTip}</span>
                      <button
                        type="button"
                        onClick={() => applyPreset(p)}
                        style={{
                          padding: '0.3rem 0.7rem',
                          borderRadius: '8px',
                          background: '#1B3B82',
                          color: '#FDF9EC',
                          font: '700 0.72rem/1 var(--font-ui)',
                          cursor: 'pointer',
                        }}
                      >
                        Trace on Map →
                      </button>
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      )}

      {tab === 'names' && (
        <div style={{ display: 'grid', gap: '0.65rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { sfxPop(); setNameCat(c) }}
                style={{
                  padding: '0.3rem 0.65rem',
                  borderRadius: '99px',
                  font: '700 0.7rem/1.2 var(--font-ui)',
                  cursor: 'pointer',
                  background: nameCat === c ? '#B8322E' : 'rgba(27,59,130,0.08)',
                  color: nameCat === c ? '#fff' : '#1B3B82',
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.6rem' }}>
            {filteredNames.map((r, ri) => {
              const locked = previewOnly && ri >= 4
              return (
                <div
                  key={r.name}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '11px',
                    background: 'rgba(255,255,255,0.88)',
                    border: '1.5px solid rgba(27,59,130,0.2)',
                    display: 'grid',
                    gap: '0.25rem',
                  }}
                >
                  <span style={{ font: '700 0.66rem/1 var(--font-ui)', textTransform: 'uppercase', color: '#B8322E' }}>{r.cat}</span>
                  <b style={{ font: '800 0.85rem/1.25 var(--font-ui)', color: '#1B3B82' }}>{r.name}</b>
                  {locked ? (
                    <span style={{ font: '600 0.76rem/1.35 var(--font-ui)', color: '#B8322E' }}>🔒 Scholar Vault Exclusive</span>
                  ) : (
                    <>
                      <div style={{ font: '400 1.02rem/1.35 var(--font-pen)', color: '#15803D' }}>{r.eq}</div>
                      <span style={{ font: '500 0.76rem/1.35 var(--font-ui)', color: '#475569' }}>{r.note}</span>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {tab === 'tests' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.6rem' }}>
          {DISTINGUISH_TESTS.map((t, ti) => {
            const locked = previewOnly && ti >= 3
            return (
              <div
                key={t.pair}
                style={{
                  padding: '0.75rem',
                  borderRadius: '11px',
                  background: 'rgba(255,255,255,0.88)',
                  border: '1.5px solid rgba(21,128,61,0.28)',
                  display: 'grid',
                  gap: '0.22rem',
                }}
              >
                <b style={{ font: '800 0.82rem/1.25 var(--font-ui)', color: '#1B3B82' }}>{t.pair}</b>
                {locked ? (
                  <span style={{ font: '600 0.76rem/1.35 var(--font-ui)', color: '#B8322E' }}>🔒 Unlock full 8 Board Distinction Tests in Portal</span>
                ) : (
                  <>
                    <div style={{ font: '700 0.74rem/1.3 var(--font-ui)', color: '#B8322E' }}>Test: {t.reagent}</div>
                    <div style={{ font: '400 1rem/1.35 var(--font-pen)', color: '#16243E' }}>{t.result}</div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
