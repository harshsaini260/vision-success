'use client'

import { useEffect, useMemo, useState } from 'react'
import { sfxBanana, sfxBoing, sfxChime, sfxPop, sfxSplatter } from '@/lib/sfx'
import { NOTE_CLASSES, NOTE_SUBJECTS } from '@/lib/notes/noteIndex'
import { ComicBurst } from '@/components/CartoonCrew'

/* ─── INTERACTIVE NOTE LEARNING COMPANIONS ───
   1) Step-by-Step Hint Unlocker on Solved Numericals (No-Spoiler Guided Mode)
   2) Zero-Jargon Everyday Story + Memory Hack + Examiner Trap vs Topper Fix
   3) Tactile Flip Flashcard Deck per Chapter
   4) Cross-Syllabus ⚡ Flashcard Sprint Mode inside the Study Vault */

export function GuidedSolvedExample({ solved }) {
  const steps = useMemo(() => {
    if (Array.isArray(solved?.steps) && solved.steps.length > 0) return solved.steps
    const raw = String(solved?.a || '')
    const parts = raw.split(/(?=Step\s*\d+:)|(?<=[.!])\s+(?=[A-Z0-9])/).map((s) => s.trim()).filter(Boolean)
    return parts.length > 1 ? parts : [raw]
  }, [solved])

  const [guided, setGuided] = useState(false)
  const [revealed, setRevealed] = useState(1)

  useEffect(() => {
    setGuided(false)
    setRevealed(1)
  }, [solved?.q])

  if (!solved) return null

  return (
    <div
      style={{
        marginTop: '0.7rem',
        padding: '0.78rem 0.92rem',
        borderRadius: '10px',
        background: 'rgba(21, 128, 61, 0.08)',
        border: '1.5px solid rgba(21, 128, 61, 0.35)',
        borderLeft: '4px solid #15803D',
        display: 'grid',
        gap: '0.42rem',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
        <b style={{ font: '800 0.74rem/1.2 var(--font-ui)', letterSpacing: '0.07em', textTransform: 'uppercase', color: '#15803D' }}>
          ★ Full-Marks Solved Example (Stepwise Board Key)
        </b>
        {steps.length > 1 && (
          <button
            type="button"
            className="pt-copy-btn"
            onClick={() => {
              sfxPop()
              if (!guided) {
                setGuided(true)
                setRevealed(1)
              } else {
                setGuided(false)
              }
            }}
          >
            {guided ? '👁 Show Full Key' : '🙈 Solve Step-by-Step'}
          </button>
        )}
      </div>

      <div style={{ font: '600 0.9rem/1.4 var(--font-ui)', color: '#16243E' }}>Q. {solved.q}</div>

      {!guided ? (
        <div style={{ font: '400 1.06rem/1.48 var(--font-pen)', color: '#1B3B82' }}>{solved.a}</div>
      ) : (
        <div style={{ display: 'grid', gap: '0.35rem' }}>
          {steps.slice(0, revealed).map((st, si) => (
            <div
              key={si}
              style={{
                padding: '0.42rem 0.65rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.72)',
                borderLeft: '3px solid #1B3B82',
                font: '400 1.02rem/1.42 var(--font-pen)',
                color: '#1B3B82',
              }}
            >
              <span style={{ font: '800 0.66rem/1 var(--font-ui)', color: '#15803D', textTransform: 'uppercase', marginRight: '0.4rem' }}>
                Step {si + 1}:
              </span>
              {st}
            </div>
          ))}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.15rem' }}>
            {revealed < steps.length ? (
              <button
                type="button"
                className="pt-cozy-btn-ink"
                style={{ padding: '0.34rem 0.78rem', fontSize: '0.72rem' }}
                onClick={() => { sfxPop(); setRevealed((r) => Math.min(steps.length, r + 1)) }}
              >
                Reveal Step {revealed + 1} of {steps.length} →
              </button>
            ) : (
              <span style={{ font: '700 0.74rem/1.2 var(--font-ui)', color: '#15803D' }}>
                ✓ Complete Solution Uncovered!
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export function StoryAndMistakesPanel({ story, mnemonic, mistakes = [], showStory = true, showMistakes = true }) {
  return (
    <>
      {showStory && (story || mnemonic) && (
        <div className="pt-story-box">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
            <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0369A1' }}>
              💡 Zero-Jargon Everyday Explanation · Read in Plain English
            </span>
          </div>
          {story && (
            <p style={{ margin: 0, font: '500 0.9rem/1.55 var(--font-ui)', color: '#0F172A' }}>
              {story}
            </p>
          )}
          {mnemonic && (
            <div className="pt-mnemonic-pill">
              <strong style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#92400E', marginBottom: '0.18rem' }}>
                🧠 5-Second Memory Hack / Shortcut:
              </strong>
              {mnemonic}
            </div>
          )}
        </div>
      )}

      {showMistakes && Array.isArray(mistakes) && mistakes.length > 0 && (
        <div className="pt-mistake-grid">
          <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#B8322E' }}>
            ⚠️ Common Exam Trap vs Topper Full-Marks Fix
          </span>
          {mistakes.map((m, mi) => (
            <div key={mi} className="pt-mistake-row">
              <div className="pt-mistake-bad">
                <strong style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '0.15rem' }}>
                  ❌ What Most Students Lose Marks On:
                </strong>
                {m.wrong}
              </div>
              <div className="pt-mistake-good">
                <strong style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '0.15rem' }}>
                  ✓ What Toppers Write (100/100):
                </strong>
                {m.fix}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export function ChapterFlashcardDeck({ noteId, flashcards = [], masteredIds = [], onToggleMastered }) {
  const [flipped, setFlipped] = useState({})
  const [showHint, setShowHint] = useState({})

  if (!Array.isArray(flashcards) || flashcards.length === 0) return null

  const doneCount = flashcards.filter((_, idx) => masteredIds.includes(`${noteId}::${idx}`)).length

  return (
    <div className="pt-fc-deck">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.45rem' }}>
        <div>
          <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#1B3B82' }}>
            🃏 Interactive Flip Flashcards ({flashcards.length} Cards · Tap Any Card to Flip)
          </span>
        </div>
        <span className="pt-score-badge is-high" style={{ fontSize: '0.72rem' }}>
          ✓ {doneCount}/{flashcards.length} Mastered
        </span>
      </div>

      <div className="pt-fc-grid">
        {flashcards.map((fc, idx) => {
          const cardKey = `${noteId}::${idx}`
          const isFlipped = !!flipped[cardKey]
          const isMastered = masteredIds.includes(cardKey)
          const hintVisible = !!showHint[cardKey]
          return (
            <div
              key={cardKey}
              role="button"
              tabIndex={0}
              onClick={() => {
                sfxPop()
                setFlipped((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }))
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  sfxPop()
                  setFlipped((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }))
                }
              }}
              className={`pt-fc-card ${isFlipped ? 'is-flipped' : ''} ${isMastered ? 'is-mastered' : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem' }}>
                <span style={{ font: '800 0.66rem/1 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: isFlipped ? '#FDE047' : '#B8322E' }}>
                  {isFlipped ? '✓ Answer & Key' : `Card ${idx + 1} · Test Yourself`}
                </span>
                {isMastered && (
                  <span style={{ font: '700 0.65rem/1 var(--font-ui)', padding: '0.18rem 0.45rem', borderRadius: 99, background: '#16A34A', color: '#FFFFFF' }}>
                    Got It ✓
                  </span>
                )}
              </div>

              <div style={{ font: isFlipped ? '500 0.86rem/1.45 var(--font-ui)' : '600 0.88rem/1.4 var(--font-ui)' }}>
                {isFlipped ? fc.a : fc.q}
              </div>

              {!isFlipped && fc.hint && hintVisible && (
                <div style={{ padding: '0.35rem 0.5rem', borderRadius: 8, background: '#FEF3C7', color: '#92400E', font: '600 0.74rem/1.3 var(--font-ui)' }}>
                  💡 Clue: {fc.hint}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem', paddingTop: '0.25rem' }}>
                {!isFlipped && fc.hint ? (
                  <button
                    type="button"
                    className="pt-copy-btn"
                    style={{ fontSize: '0.68rem', padding: '0.2rem 0.5rem' }}
                    onClick={(e) => {
                      e.stopPropagation()
                      sfxBoing()
                      setShowHint((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }))
                    }}
                  >
                    {hintVisible ? 'Hide Clue' : '💡 Hint'}
                  </button>
                ) : (
                  <span style={{ font: '500 0.7rem/1 var(--font-ui)', opacity: 0.78 }}>
                    {isFlipped ? 'Tap to see question ↻' : 'Tap to flip →'}
                  </span>
                )}

                {isFlipped && (
                  <button
                    type="button"
                    className="pt-copy-btn"
                    style={{
                      fontSize: '0.7rem',
                      padding: '0.25rem 0.6rem',
                      background: isMastered ? '#16A34A' : '#FACC15',
                      color: isMastered ? '#FFFFFF' : '#422006',
                      borderColor: 'transparent',
                      fontWeight: 700,
                    }}
                    onClick={(e) => {
                      e.stopPropagation()
                      if (!isMastered) sfxChime()
                      onToggleMastered(cardKey)
                    }}
                  >
                    {isMastered ? '✓ Mastered' : 'Mark Got It ✓'}
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function FlashcardSprint({ notes = [], masteredIds = [], onToggleMastered, onOpenChapter }) {
  const [klass, setKlass] = useState('All')
  const [subject, setSubject] = useState('All')
  const [idx, setIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [streak, setStreak] = useState(0)

  const pool = useMemo(() => {
    const cards = []
    for (const n of notes) {
      if (klass !== 'All' && n.klass !== klass) continue
      if (subject !== 'All' && n.subject !== subject) continue
      const list = Array.isArray(n.flashcards) ? n.flashcards : []
      list.forEach((fc, ci) => {
        cards.push({
          key: `${n.id}::${ci}`,
          noteId: n.id,
          klass: n.klass,
          subject: n.subject,
          chapter: n.chapter,
          ...fc,
        })
      })
    }
    return cards
  }, [notes, klass, subject])

  useEffect(() => {
    setIdx(0)
    setFlipped(false)
    setShowHint(false)
  }, [klass, subject, pool.length])

  if (pool.length === 0) {
    return (
      <div className="pt-sprint-stage">
        <p style={{ margin: 0, fontWeight: 600 }}>No flashcards match this filter yet — try switching to &ldquo;All&rdquo;!</p>
      </div>
    )
  }

  const safeIdx = idx % pool.length
  const cur = pool[safeIdx]
  const isMastered = masteredIds.includes(cur.key)
  const masteredCount = pool.filter((c) => masteredIds.includes(c.key)).length

  const nextCard = (gotIt) => {
    if (gotIt) {
      sfxBanana()
      setStreak((s) => s + 1)
      if (!isMastered) onToggleMastered(cur.key)
    } else {
      sfxSplatter()
      setStreak(0)
    }
    setFlipped(false)
    setShowHint(false)
    setIdx((i) => (i + 1) % pool.length)
  }

  return (
    <div className="pt-sprint-stage">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
        <div>
          <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.09em', textTransform: 'uppercase', color: '#B8322E' }}>
            ⚡ Active Recall Mode · {pool.length} Rapid Flashcards
          </span>
          <h3 style={{ margin: '0.2rem 0 0', font: '400 1.45rem/1.2 var(--font-pen)', color: '#1B3B82' }}>
            Test Your Brain Before Looking at the Key!
          </h3>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
          {streak > 0 && <ComicBurst word={`🔥 ${streak} STREAK!`} tone="cake" />}
          <span className="pt-chip" style={{ background: '#15803D', color: '#FFFFFF', borderColor: '#15803D' }}>
            ✓ {masteredCount}/{pool.length} Mastered
          </span>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
        {['All', ...NOTE_CLASSES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => { sfxPop(); setKlass(c) }}
            className={`pt-study-tab ${klass === c ? 'is-on' : ''}`}
          >
            {c}
          </button>
        ))}
        <span style={{ opacity: 0.3, padding: '0 0.25rem' }}>|</span>
        {['All', ...NOTE_SUBJECTS].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => { sfxPop(); setSubject(s) }}
            className={`pt-study-tab ${subject === s ? 'is-on' : ''}`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Big Focus Card */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => { sfxPop(); setFlipped((f) => !f) }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sfxPop(); setFlipped((f) => !f) }
        }}
        style={{
          padding: '1.35rem 1.2rem',
          borderRadius: '16px',
          minHeight: '190px',
          display: 'grid',
          gap: '0.75rem',
          alignContent: 'center',
          cursor: 'pointer',
          background: flipped ? 'linear-gradient(145deg, #16243E, #1B3B82)' : '#FFFDF7',
          color: flipped ? '#FDF9EC' : '#16243E',
          border: `2px solid ${flipped ? '#F59E0B' : '#1B3B82'}`,
          boxShadow: '0 14px 28px rgba(27,59,130,0.14)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ font: '800 0.7rem/1.2 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: flipped ? '#FDE047' : '#B8322E' }}>
            {cur.klass} · {cur.subject} · Card {safeIdx + 1} / {pool.length}
          </span>
          <span style={{ font: '600 0.72rem/1.2 var(--font-ui)', opacity: 0.8 }}>
            {cur.chapter}
          </span>
        </div>

        <div style={{ font: flipped ? '500 1.04rem/1.52 var(--font-ui)' : '400 1.38rem/1.38 var(--font-pen)' }}>
          {flipped ? cur.a : cur.q}
        </div>

        {!flipped && showHint && cur.hint && (
          <div style={{ padding: '0.45rem 0.7rem', borderRadius: 10, background: '#FEF3C7', color: '#92400E', font: '600 0.8rem/1.35 var(--font-ui)' }}>
            💡 Hint: {cur.hint}
          </div>
        )}

        <div style={{ font: '600 0.74rem/1.2 var(--font-ui)', opacity: 0.78 }}>
          {flipped ? 'Now rate yourself below ↓ (or tap card to flip back)' : 'Tap anywhere on card to reveal Answer →'}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {!flipped && cur.hint && (
            <button type="button" onClick={() => { sfxBoing(); setShowHint((h) => !h) }} className="pt-cozy-btn-ghost">
              💡 {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
          )}
          {flipped ? (
            <>
              <button
                type="button"
                onClick={() => nextCard(false)}
                className="pt-cozy-btn-ghost"
                style={{ borderColor: '#DC2626', color: '#991B1B' }}
              >
                ↻ Need Practice
              </button>
              <button
                type="button"
                onClick={() => nextCard(true)}
                className="pt-cozy-btn-gold"
                style={{ background: 'linear-gradient(135deg, #15803D, #16A34A)' }}
              >
                ✓ Got It! (+Streak) →
              </button>
            </>
          ) : (
            <button type="button" onClick={() => { sfxPop(); setFlipped(true) }} className="pt-cozy-btn-ink">
              Reveal Answer →
            </button>
          )}
        </div>

        {onOpenChapter && (
          <button
            type="button"
            onClick={() => onOpenChapter(cur.noteId)}
            className="pt-cozy-btn-ghost"
          >
            📖 Open Full Chapter Note →
          </button>
        )}
      </div>
    </div>
  )
}
