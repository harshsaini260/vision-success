'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { NOTE_CLASSES, NOTE_SUBJECTS, noteEnhancementOf } from '@/lib/notes/noteIndex'
import { PYQ_CLASSES, PYQ_YEARS } from '@/lib/notes/pyqIndex'
import NoteDiagram from '@/components/portal/NoteDiagrams'
import OrganicRoadmap from '@/components/portal/OrganicRoadmap'
import {
  ChapterFlashcardDeck,
  FlashcardSprint,
  GuidedSolvedExample,
  StoryAndMistakesPanel,
} from '@/components/portal/StudyCompanions'
import { sfxBanana, sfxBoing, sfxSplatter } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'
import { SITE, wa } from '@/lib/site'
import './portal.css'

/* ─── SURINDER SIR HANDWRITTEN STUDY VAULT ───
   Physical ruled notebook rendered in Surinder Sir's actual vectorized
   handwriting font (SurinderSirHand), fountain-pen vector diagrams,
   Zero-Jargon Everyday Story Mode, Interactive Flip Flashcards,
   Guided Step-by-Step Numerical Solver, crimson Board/JEE/NEET trap boxes,
   1-tap formula copy, pen ink toggle, revision completion stamps, and Polar watermark. */

const REV_KEY = 'vs-revised-notes-v1'
const CARDS_KEY = 'vs-mastered-cards-v1'
const INKS = [
  { id: 'royal', label: 'Fountain Blue', dot: '#1B3B82' },
  { id: 'graphite', label: 'Graphite Jet', dot: '#1F2937' },
  { id: 'crimson', label: 'Burgundy Margin', dot: '#6B1D2F' },
]

export default function HandwrittenReader({
  notes = [],
  lockedCatalog = [],
  pyqPapers = [],
  lockedPyqCatalog = [],
  initialVaultMode = 'notes',
  previewOnly = false,
  studentName = 'Student',
  kickerText = '',
  headingNode = null,
  onLaunchLab = null,
  cozyLockCta = null,
  onOpenSignIn = null,
}) {
  const [vaultMode, setVaultMode] = useState(
    initialVaultMode === 'pyq' ? 'pyq' : initialVaultMode === 'organic' ? 'organic' : initialVaultMode === 'cards' ? 'cards' : 'notes',
  )

  useEffect(() => {
    if (initialVaultMode === 'pyq' || initialVaultMode === 'organic' || initialVaultMode === 'cards') {
      setVaultMode(initialVaultMode)
    }
  }, [initialVaultMode])
  const [klass, setKlass] = useState('All')
  const [subject, setSubject] = useState('All')
  const [pyqYear, setPyqYear] = useState('All')
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState(null)
  const [studySection, setStudySection] = useState('all') // 'all' | 'story' | 'pages' | 'cards' | 'traps'
  const [ink, setInk] = useState('royal')
  const [revisedIds, setRevisedIds] = useState([])
  const [masteredCardIds, setMasteredCardIds] = useState([])
  const [copiedIdx, setCopiedIdx] = useState(-1)
  const [quizAnswer, setQuizAnswer] = useState({})
  const [lockedPick, setLockedPick] = useState(null)

  const hasPyqMode = pyqPapers.length > 0 || lockedPyqCatalog.length > 0
  const isOrganicMode = vaultMode === 'organic'
  const isCardsMode = vaultMode === 'cards'
  const isPyqMode = hasPyqMode && vaultMode === 'pyq'
  const sourceItems = isPyqMode ? pyqPapers : notes
  const sourceLockedCatalog = isPyqMode ? lockedPyqCatalog : lockedCatalog
  const totalFlashcardsCount = useMemo(
    () => (notes || []).reduce((sum, n) => sum + (Array.isArray(n.flashcards) ? n.flashcards.length : 0), 0),
    [notes],
  )

  const switchMode = (nextMode) => {
    setVaultMode(nextMode)
    setOpenId(null)
    setLockedPick(null)
    setKlass('All')
    setSubject('All')
    setPyqYear('All')
    setSearch('')
  }

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(REV_KEY) || '[]')
      if (Array.isArray(saved)) setRevisedIds(saved)
      const savedCards = JSON.parse(localStorage.getItem(CARDS_KEY) || '[]')
      if (Array.isArray(savedCards)) setMasteredCardIds(savedCards)
    } catch {}
  }, [])

  useEffect(() => {
    setStudySection('all')
  }, [openId])

  const toggleMasteredCard = (cardKey) => {
    setMasteredCardIds((prev) => {
      const next = prev.includes(cardKey) ? prev.filter((x) => x !== cardKey) : [...prev, cardKey]
      try { localStorage.setItem(CARDS_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }

  const toggleRevised = (id) => {
    setRevisedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try { localStorage.setItem(REV_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }

  const copyFormula = async (txt, idx) => {
    try {
      await navigator.clipboard.writeText(txt)
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx(-1), 1600)
    } catch {}
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return sourceItems.filter((n) => {
      if (klass !== 'All' && n.klass !== klass) return false
      if (subject !== 'All' && n.subject !== subject) return false
      if (isPyqMode && pyqYear !== 'All' && String(n.year || '') !== pyqYear) return false
      if (q) {
        const hay = `${n.chapter} ${n.subtitle} ${n.subject} ${n.klass} ${n.year || ''} ${(n.pages || []).map((p) => `${p.heading || ''} ${p.formula || ''}`).join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [sourceItems, klass, subject, isPyqMode, pyqYear, search])

  const activeIdx = useMemo(() => filtered.findIndex((n) => n.id === openId), [filtered, openId])
  const activeNote = useMemo(
    () => (activeIdx >= 0 ? filtered[activeIdx] : sourceItems.find((n) => n.id === openId)) || null,
    [filtered, activeIdx, sourceItems, openId],
  )

  const catalogPool = useMemo(() => (sourceLockedCatalog.length > 0 ? sourceLockedCatalog : sourceItems), [sourceLockedCatalog, sourceItems])
  const unlockedIds = useMemo(() => new Set(sourceItems.map((n) => n.id)), [sourceItems])
  const lockedFiltered = useMemo(() => {
    if (!previewOnly || sourceLockedCatalog.length === 0) return []
    const q = search.trim().toLowerCase()
    return sourceLockedCatalog.filter((n) => {
      if (unlockedIds.has(n.id)) return false
      if (klass !== 'All' && n.klass !== klass) return false
      if (subject !== 'All' && n.subject !== subject) return false
      if (isPyqMode && pyqYear !== 'All' && String(n.year || '') !== pyqYear) return false
      if (q) {
        const hay = `${n.chapter} ${n.subtitle} ${n.subject} ${n.klass} ${n.year || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [previewOnly, sourceLockedCatalog, unlockedIds, klass, subject, isPyqMode, pyqYear, search])

  const classPool = isPyqMode ? PYQ_CLASSES : NOTE_CLASSES
  const availableClasses = useMemo(() => ['All', ...classPool.filter((c) => catalogPool.some((n) => n.klass === c))], [classPool, catalogPool])
  const availableSubjects = useMemo(() => ['All', ...NOTE_SUBJECTS.filter((s) => catalogPool.some((n) => n.subject === s))], [catalogPool])
  const availableYears = useMemo(() => (isPyqMode ? ['All', ...PYQ_YEARS.filter((y) => catalogPool.some((n) => String(n.year) === y))] : []), [isPyqMode, catalogPool])
  const revisedCount = useMemo(() => sourceItems.filter((n) => revisedIds.includes(n.id)).length, [sourceItems, revisedIds])

  return (
    <section className="pt-card" aria-labelledby="pt-vault">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem', marginBottom: '0.9rem' }}>
        <div>
          <p className="vp-kicker" style={{ marginBottom: '0.25rem' }}>
            {kickerText || `Written in ${activeNote?.author || 'Surinder Sir'}’s Own Handwriting Font`}
          </p>
          <h2 id="pt-vault" className="vp-h2" style={{ marginBottom: 0 }}>
            {headingNode || <>Handwritten Study <em>Vault</em> ({notes.length})</>}
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {!previewOnly && sourceItems.length > 0 && (
            <span className="pt-score-badge is-high" title="Chapters marked revised/solved on this device">
              ✓ {revisedCount}/{sourceItems.length} {isPyqMode ? 'PYQs Solved' : 'Revised'}
            </span>
          )}
          {previewOnly && (
            <span className="pt-score-badge" style={{ background: 'rgba(217, 119, 6, 0.14)', color: '#92400E', borderColor: 'rgba(217, 119, 6, 0.38)' }}>
              ✨ {sourceItems.length} Free Samplers · {sourceLockedCatalog.length || 48} {isPyqMode ? 'Board PYQs' : 'Full Syllabus'}
            </span>
          )}
          {activeNote && (
            <>
              {!activeNote.isPreview && (
                <button
                  type="button"
                  className="pt-chip cursor-pointer"
                  onClick={() => toggleRevised(activeNote.id)}
                >
                  {revisedIds.includes(activeNote.id) ? (isPyqMode ? '★ PYQ Mastered' : '★ Marked Revised') : (isPyqMode ? '○ Mark PYQ Solved' : '○ Mark Revised')}
                </button>
              )}
              {!activeNote.isPreview && (
                <button type="button" className="pt-chip pt-chip--topic cursor-pointer" onClick={() => window.print()}>
                  🖨 Print Sheet
                </button>
              )}
              <button type="button" className="pt-chip cursor-pointer" onClick={() => setOpenId(null)}>
                {isPyqMode ? '← All Board Papers' : '← All Notebooks'}
              </button>
            </>
          )}
        </div>
      </div>

      <div
        id="pt-pyq-vault"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '0.95rem',
          padding: '0.4rem',
          borderRadius: '14px',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(229, 193, 88, 0.24)',
        }}
        role="tablist"
        aria-label="Study archive mode"
      >
        <button
          type="button"
          role="tab"
          aria-selected={vaultMode === 'notes'}
          onClick={() => switchMode('notes')}
          className={`pt-pill ${vaultMode === 'notes' ? 'is-on' : ''}`}
          style={{ flex: '1 1 170px', justifyContent: 'center', fontWeight: 700 }}
        >
          ✍ Handwritten Notes ({notes.length}{previewOnly && lockedCatalog.length ? ` Free · ${lockedCatalog.length} Vault` : ''})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isOrganicMode}
          onClick={() => switchMode('organic')}
          className={`pt-pill ${isOrganicMode ? 'is-on' : ''}`}
          style={{ flex: '1 1 200px', justifyContent: 'center', fontWeight: 700 }}
        >
          🧬 Organic Superhighway (Connect All)
        </button>
        {totalFlashcardsCount > 0 && (
          <button
            type="button"
            role="tab"
            aria-selected={isCardsMode}
            onClick={() => switchMode('cards')}
            className={`pt-pill ${isCardsMode ? 'is-on' : ''}`}
            style={{ flex: '1 1 170px', justifyContent: 'center', fontWeight: 700 }}
          >
            ⚡ Flashcard Sprint ({totalFlashcardsCount})
          </button>
        )}
        {hasPyqMode && (
          <button
            type="button"
            role="tab"
            aria-selected={isPyqMode}
            onClick={() => switchMode('pyq')}
            className={`pt-pill ${isPyqMode ? 'is-on' : ''}`}
            style={{ flex: '1 1 180px', justifyContent: 'center', fontWeight: 700 }}
          >
            🏛 10-Yr Board PYQs ({pyqPapers.length}{previewOnly && lockedPyqCatalog.length ? ` Free · ${lockedPyqCatalog.length} Vault` : ' Solved'})
          </button>
        )}
      </div>

      {isOrganicMode ? (
        <OrganicRoadmap
          previewOnly={previewOnly}
          onLaunchLab={onLaunchLab}
          onOpenSignIn={onOpenSignIn}
        />
      ) : isCardsMode ? (
        <FlashcardSprint
          notes={notes}
          masteredIds={masteredCardIds}
          onToggleMastered={toggleMasteredCard}
          onOpenChapter={(noteId) => {
            setVaultMode('notes')
            setOpenId(noteId)
          }}
        />
      ) : !activeNote ? (
        <>
          {sourceItems.length > 0 && (
            <div style={{ display: 'grid', gap: '0.55rem', marginBottom: '0.95rem' }}>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isPyqMode ? 'Search Board year, question or diagram (2025, Transformer, Nephron, BPT)…' : 'Search chapter or formula (Gauss, DNA, Optics)…'}
                className="pt-search-bar"
                aria-label="Search handwritten notes and Board PYQs"
              />
              {availableClasses.length > 2 && (
                <div className="pt-filter-row no-scrollbar">
                  {availableClasses.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setKlass(c)}
                      className={`pt-pill ${klass === c ? 'is-on' : ''}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
              {availableSubjects.length > 2 && (
                <div className="pt-filter-row no-scrollbar">
                  {availableSubjects.map((s) => {
                    const subAll = catalogPool.filter((n) => n.subject === s && (klass === 'All' || n.klass === klass) && (!isPyqMode || pyqYear === 'All' || String(n.year || '') === pyqYear))
                    const subDone = subAll.filter((n) => revisedIds.includes(n.id)).length
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSubject(s)}
                        className={`pt-pill ${subject === s ? 'is-on' : ''}`}
                      >
                        {s}
                        {s !== 'All' && subAll.length > 0
                          ? previewOnly
                            ? ` (${subAll.length})`
                            : ` (${subDone}/${subAll.length})`
                          : ''}
                      </button>
                    )
                  })}
                </div>
              )}
              {isPyqMode && availableYears.length > 2 && (
                <div className="pt-filter-row no-scrollbar">
                  {availableYears.map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setPyqYear(yr)}
                      className={`pt-pill ${pyqYear === yr ? 'is-on' : ''}`}
                    >
                      {yr === 'All' ? 'All 10 Years (2016–2025)' : `Board ${yr}`}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {previewOnly && (
            <div className="pt-cozy-banner">
              <div className="pt-cozy-banner-copy" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: '1 1 280px' }}>
                <img src="/images/pola/pola-ink.webp" alt="" width="44" height="50" style={{ width: 42, height: 'auto', flexShrink: 0 }} />
                <div>
                  <strong>
                    {isPyqMode
                      ? '🏛 Cozy Peek · Previous 10 Years Solved Board Archive (2016–2025)'
                      : '☕ Cozy Peek · Best-Of Notebook Samplers Inside'}
                  </strong>
                  <span>
                    {isPyqMode
                      ? `Preview 2 iconic Board 5-Mark prompts with diagrams below. All ${lockedPyqCatalog.length} complete solved 2016–2025 CBSE & HPBOSE question papers with stepwise marking schemes unlock exclusively for enrolled Class 10 & 12 scholars.`
                      : `Read ${sourceItems.length} cherry-picked Best-Of chapters + try our live Organic Superhighway tab! All ${lockedCatalog.length || 50} complete Class 10–12 PCMB notebooks — full stepwise proofs, solved Board numericals, Surinder Sir Traps & quizzes — unlock exclusively with an enrolled Student or Parent Login ID.`}
                  </span>
                </div>
              </div>
              <div className="pt-cozy-veil-actions">
                {cozyLockCta || (
                  <Link href="/portal" className="pt-cozy-btn-ink">
                    🔑 Unlock with Student ID
                  </Link>
                )}
                <Link href="/appointment" className="pt-cozy-btn-gold">
                  Book Free Demo Class 🌱
                </Link>
              </div>
            </div>
          )}

          {previewOnly && lockedPick && (
            <div
              role="region"
              aria-label="Locked chapter notice"
              className="pt-cozy-veil"
              style={{ marginTop: 0, marginBottom: '1rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div>
                  <span style={{ font: '800 0.7rem/1.2 var(--font-ui)', letterSpacing: '0.09em', textTransform: 'uppercase', color: '#B8322E' }}>
                    🔒 Enrolled Scholars Only · {lockedPick.klass} · {lockedPick.subject}
                  </span>
                  <h3 style={{ margin: '0.25rem 0 0.15rem', font: '400 1.45rem/1.25 var(--font-pen)', color: '#1B3B82' }}>
                    {lockedPick.chapter}
                  </h3>
                  <p style={{ margin: 0, font: '500 0.82rem/1.45 var(--font-ui)', color: '#374151' }}>
                    This full chapter — diagrams, stepwise full-marks derivations, Crimson Traps &amp; practice MCQs ({lockedPick.subtitle}) — is reserved for Vision Success scholars.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLockedPick(null)}
                  className="pt-copy-btn"
                  aria-label="Close locked chapter notice"
                >
                  ✕
                </button>
              </div>
              <div className="pt-cozy-veil-actions">
                {cozyLockCta || (
                  <Link href="/portal" className="pt-cozy-btn-ink">
                    🔑 Sign In with Student ID
                  </Link>
                )}
                <Link href="/appointment" className="pt-cozy-btn-gold">
                  Join Batch of 15 · Free Demo 🌱
                </Link>
                <a
                  href={wa(`Namaste ${SITE.contactName}! I want access to "${lockedPick.chapter}" (${lockedPick.klass} ${lockedPick.subject}) and would love to join Vision Success.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-cozy-btn-ghost"
                >
                  💬 Ask Surinder Sir
                </a>
              </div>
            </div>
          )}

          {filtered.length === 0 && lockedFiltered.length === 0 ? (
            <p className="vp-body">
              {sourceItems.length === 0 && !previewOnly
                ? (isPyqMode ? 'No 10-year solved Board papers matched your batch yet.' : 'No handwritten notebooks unlocked for your account yet. Ask Surinder Sir to unlock your batch chapters.')
                : 'No items match that filter — try clearing the search box.'}
            </p>
          ) : (
            <div className="pt-vault-grid">
              {filtered.map((n) => {
                const isDone = revisedIds.includes(n.id)
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => { setLockedPick(null); setOpenId(n.id) }}
                    className="pt-notebook-card"
                  >
                    <div className="pt-nb-spine" aria-hidden />
                    <div className="pt-nb-top">
                      <span className="pt-chip">{n.klass} · {n.subject}</span>
                      {n.year && (
                        <span className="pt-chip" style={{ background: 'rgba(184,50,46,0.12)', color: '#B8322E', borderColor: 'rgba(184,50,46,0.34)' }}>
                          🏛 {n.year} {n.marksTag || 'Board'}
                        </span>
                      )}
                      {n.isPreview ? (
                        <span className="pt-chip" style={{ background: 'rgba(217,119,6,0.16)', color: '#92400E', borderColor: 'rgba(217,119,6,0.42)' }}>
                          ✨ Free Peek
                        </span>
                      ) : (
                        n.diagramKey && <span className="pt-chip pt-chip--topic">✏ Diagram</span>
                      )}
                      {isDone && !n.isPreview && <span className="pt-chip" style={{ background: 'rgba(21,128,61,0.12)', color: '#15803D', borderColor: 'rgba(21,128,61,0.35)' }}>✓ {isPyqMode ? 'Solved' : 'Revised'}</span>}
                    </div>
                    <b>{n.chapter}</b>
                    <small>{n.subtitle}</small>
                    <div className="pt-nb-foot">
                      <span>✍ {n.author || 'Surinder Sir'}</span>
                      <em>{n.isPreview ? 'Read free sampler →' : isPyqMode ? 'Open solved key →' : 'Open notebook →'}</em>
                    </div>
                  </button>
                )
              })}

              {lockedFiltered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLockedPick(item)}
                  className="pt-cozy-locked-card"
                >
                  <div className="pt-nb-top">
                    <span className="pt-chip">{item.klass} · {item.subject}</span>
                    {item.year && (
                      <span className="pt-chip" style={{ background: 'rgba(27,59,130,0.08)', color: '#1B3B82', borderColor: 'rgba(27,59,130,0.22)' }}>
                        🏛 {item.year} · {item.marksTag}
                      </span>
                    )}
                    <span className="pt-chip" style={{ background: 'rgba(184,50,46,0.1)', color: '#B8322E', borderColor: 'rgba(184,50,46,0.28)' }}>
                      🔒 Scholars Only
                    </span>
                  </div>
                  <b>{item.chapter}</b>
                  <small>{item.subtitle}</small>
                  <div className="pt-nb-foot" style={{ marginTop: '0.2rem', color: '#B8322E' }}>
                    <span>✍ Surinder Sir Full-Marks Key</span>
                    <em>Join / Unlock →</em>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <article className="pt-paper-sheet" data-ink={ink}>
          {/* Header stamped in ink inside the top margin */}
          <header className="pt-paper-head">
            <div>
              <span className="pt-paper-meta">{activeNote.klass} · {activeNote.subject} · {activeNote.tag}</span>
              <h3>{activeNote.chapter}</h3>
              <p className="pt-paper-sub">{activeNote.subtitle}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
              {revisedIds.includes(activeNote.id) && (
                <span className="pt-rev-stamp">REVISED ✓</span>
              )}
              <div style={{ display: 'flex', gap: '0.28rem', padding: '0.25rem 0.45rem', borderRadius: 99, background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(27,59,130,0.18)' }}>
                {INKS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    title={`Switch pen to ${opt.label}`}
                    onClick={() => setInk(opt.id)}
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      background: opt.dot,
                      border: ink === opt.id ? '2px solid #D97706' : '1px solid rgba(0,0,0,0.2)',
                      cursor: 'pointer',
                    }}
                    aria-label={opt.label}
                  />
                ))}
              </div>
              <div className="pt-paper-seal">
                <img src="/images/pola/pola-ink.webp" alt="" width="54" height="62" />
                <span>Copy · {studentName}</span>
              </div>
            </div>
          </header>

          {/* Official CBSE / HPBOSE Marking Scheme Topper Checklist */}
          {(activeNote.boardWeight || (activeNote.markingCues && activeNote.markingCues.length > 0)) && (
            <div
              style={{
                marginBottom: '0.9rem',
                padding: '0.8rem 0.95rem',
                borderRadius: '12px',
                background: 'rgba(27, 59, 130, 0.06)',
                border: '1.5px solid rgba(27, 59, 130, 0.24)',
                borderLeft: '4px solid #B8322E',
                display: 'grid',
                gap: '0.35rem',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
                <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#B8322E' }}>
                  🎯 Board Examiner Full-Marks Strategy
                </span>
                {activeNote.boardWeight && (
                  <span style={{ font: '700 0.72rem/1.2 var(--font-ui)', color: '#1B3B82' }}>
                    {activeNote.boardWeight}
                  </span>
                )}
              </div>
              {Array.isArray(activeNote.markingCues) && activeNote.markingCues.length > 0 && (
                <ul style={{ margin: '0.15rem 0 0', paddingLeft: '1.1rem', display: 'grid', gap: '0.2rem', font: '600 0.84rem/1.45 var(--font-ui)', color: '#16243E' }}>
                  {activeNote.markingCues.map((cue, ci) => (
                    <li key={ci}>{cue}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Ink-drawn Diagram */}
          {activeNote.diagramKey && (studySection === 'all' || studySection === 'pages') && (
            <NoteDiagram diagramKey={activeNote.diagramKey} caption={activeNote.diagramCaption} />
          )}

          {/* Study View Mode Tabs inside Chapter */}
          {(() => {
            const enh = noteEnhancementOf(activeNote)
            if (!enh) return null
            const tabs = [
              { id: 'all', label: '✨ Complete View' },
              ...(enh.story || enh.mnemonic ? [{ id: 'story', label: '💡 Easy Story & Hacks' }] : []),
              { id: 'pages', label: `✍ Exam Notes (${(activeNote.pages || []).length})` },
              ...(enh.flashcards.length ? [{ id: 'cards', label: `🃏 Flashcards (${enh.flashcards.length})` }] : []),
              ...(enh.mistakes.length ? [{ id: 'traps', label: `⚠️ Trap Buster (${enh.mistakes.length})` }] : []),
            ]
            if (tabs.length <= 2) return null
            return (
              <div className="pt-study-bar" role="tablist" aria-label="Chapter study focus mode">
                {tabs.map((tb) => (
                  <button
                    key={tb.id}
                    type="button"
                    role="tab"
                    aria-selected={studySection === tb.id}
                    onClick={() => { sfxBoing(); setStudySection(tb.id) }}
                    className={`pt-study-tab ${studySection === tb.id ? 'is-on' : ''}`}
                  >
                    {tb.label}
                  </button>
                ))}
              </div>
            )
          })()}

          {/* Piece-of-Cake Cartoon Intuition Strip + Interactive Lab Shortcut */}
          {(studySection === 'all' || studySection === 'story') && (() => {
            const enh = noteEnhancementOf(activeNote)
            if (!enh?.analogy) return null
            return (
              <div
                style={{
                  marginBottom: '0.9rem',
                  padding: '0.85rem',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, rgba(254,249,195,0.95), rgba(254,240,138,0.65))',
                  border: '1.5px solid #D97706',
                  color: '#422006',
                  display: 'grid',
                  gap: '0.55rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#92400E' }}>
                    🍰 Piece of Cake Intuition · Cartoon Brain Hack
                  </span>
                  {enh.labId && (
                    onLaunchLab ? (
                      <button
                        type="button"
                        onClick={() => { sfxBoing(); onLaunchLab(enh.labId) }}
                        style={{
                          padding: '0.32rem 0.75rem',
                          borderRadius: '99px',
                          font: '700 0.72rem/1 var(--font-ui)',
                          background: '#1B3B82',
                          color: '#FDF9EC',
                          cursor: 'pointer',
                        }}
                      >
                        🧪 Play Live Concept Lab ↓
                      </button>
                    ) : (
                      <a
                        href={`/playground?lab=${enh.labId}`}
                        style={{
                          padding: '0.32rem 0.75rem',
                          borderRadius: '99px',
                          font: '700 0.72rem/1 var(--font-ui)',
                          background: '#1B3B82',
                          color: '#FDF9EC',
                          textDecoration: 'none',
                        }}
                      >
                        🧪 Play Concept Lab →
                      </a>
                    )
                  )}
                </div>
                <LabBuddy
                  mood={enh.labId === 'bio' ? 'bio' : enh.labId === 'phys' || enh.labId === 'circuit' ? 'phys' : 'chem'}
                  size={52}
                  line={enh.analogy}
                />
              </div>
            )
          })()}

          {/* Zero-Jargon Everyday Story & 5-Second Mnemonic */}
          {(() => {
            const enh = noteEnhancementOf(activeNote)
            if (!enh) return null
            return (
              <StoryAndMistakesPanel
                story={enh.story}
                mnemonic={enh.mnemonic}
                mistakes={enh.mistakes}
                showStory={studySection === 'all' || studySection === 'story'}
                showMistakes={studySection === 'all' || studySection === 'traps'}
              />
            )
          })()}

          {/* Handwritten Notebook Pages + Step-by-Step Guided Solver */}
          {(studySection === 'all' || studySection === 'pages') && (activeNote.pages || []).map((pg, idx) => (
            <section key={idx} className="pt-paper-sec">
              {activeNote.pages.length > 1 && (
                <div style={{ display: 'inline-block', marginBottom: '0.25rem', padding: '0.16rem 0.55rem', borderRadius: '99px', background: 'rgba(184,50,46,0.1)', color: '#B8322E', font: '800 0.68rem/1.2 var(--font-ui)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Page {idx + 1} of {activeNote.pages.length}
                </div>
              )}
              {pg.heading && <h4>{pg.heading}</h4>}
              <ul>
                {(pg.body || []).map((line, li) => (
                  <li key={li}>{line}</li>
                ))}
              </ul>
              <GuidedSolvedExample solved={pg.solved} />
              {pg.boxText && (
                <div className="pt-paper-trap">
                  <b>{pg.boxTitle || 'Exam Highlight ★'}</b>
                  <p>{pg.boxText}</p>
                </div>
              )}
              {pg.formula && (
                <div className="pt-paper-formula">
                  <div>
                    <span>FORMULA SHEET:</span> <b>{pg.formula}</b>
                  </div>
                  <button
                    type="button"
                    className="pt-copy-btn"
                    onClick={() => copyFormula(pg.formula, idx)}
                  >
                    {copiedIdx === idx ? '✓ Copied' : '⧉ Copy'}
                  </button>
                </div>
              )}
            </section>
          ))}

          {/* Interactive Chapter Flip Flashcards */}
          {(studySection === 'all' || studySection === 'cards') && (() => {
            const enh = noteEnhancementOf(activeNote)
            if (!enh?.flashcards?.length) return null
            return (
              <ChapterFlashcardDeck
                noteId={activeNote.id}
                flashcards={enh.flashcards}
                masteredIds={masteredCardIds}
                onToggleMastered={toggleMasteredCard}
              />
            )
          })()}

          {(previewOnly || activeNote.isPreview) && (
            <aside className="pt-cozy-veil" aria-label="Cozy invitation to unlock complete handwritten notes">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
                <img src="/images/pola/pola-ink.webp" alt="" width="54" height="62" style={{ width: 50, height: 'auto', flexShrink: 0 }} />
                <div style={{ flex: '1 1 260px' }}>
                  <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.09em', textTransform: 'uppercase', color: '#B8322E' }}>
                    ☕ Enjoyed the opening hook? Keep reading inside…
                  </span>
                  <h4 style={{ margin: '0.25rem 0 0.25rem', font: '400 1.48rem/1.25 var(--font-pen)', color: '#1B3B82' }}>
                    All 50 complete multi-page chapters, 150+ flashcards &amp; Surinder Sir Traps unlock inside!
                  </h4>
                  <p style={{ margin: 0, font: '500 0.84rem/1.5 var(--font-ui)', color: '#374151' }}>
                    You just sampled the Best-Of opening page. Enrolled Vision Success scholars (valid Student/Parent Login ID &amp; Password) unlock all {catalogPool.length || 50} deep multi-page handwritten chapters, full Organic Synthesis paths, formula sheets, MCQs &amp; printed desk handouts.
                  </p>
                </div>
              </div>
              <div className="pt-cozy-veil-actions">
                {cozyLockCta || (
                  <Link href="/portal" className="pt-cozy-btn-ink">
                    🔑 Unlock with Student Login ID
                  </Link>
                )}
                <Link href="/appointment" className="pt-cozy-btn-gold">
                  Book a Free Demo Class 🌱
                </Link>
                <Link href="/enroll" className="pt-cozy-btn-ghost">
                  Join Batch of 15 →
                </Link>
                <a
                  href={wa(`Namaste ${SITE.contactName}! I loved the free sampler for "${activeNote.chapter}" (${activeNote.klass}) and want to join Vision Success.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-cozy-btn-ghost"
                >
                  💬 Chat with Surinder Sir
                </a>
              </div>
            </aside>
          )}

          {/* Interactive Multi-Question Quick-Fire Chapter Drill (quiz + practice) */}
          {!previewOnly && !activeNote.isPreview && (() => {
            const enh = noteEnhancementOf(activeNote)
            const qList = [...(enh?.quiz ? [enh.quiz] : []), ...(enh?.practice || [])]
            if (qList.length === 0) return null
            const score = qList.filter((qz, qi) => quizAnswer[`${activeNote.id}::${qi}`] === qz.a).length
            return (
              <div
                style={{
                  marginTop: '1rem',
                  padding: '0.95rem',
                  borderRadius: '14px',
                  background: 'rgba(27, 59, 130, 0.07)',
                  border: '1.5px dashed rgba(27, 59, 130, 0.36)',
                  display: 'grid',
                  gap: '0.8rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
                  <span style={{ font: '800 0.72rem/1.2 var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#B8322E' }}>
                    ⚡ Chapter Quick-Fire Check ({qList.length} Board Questions)
                  </span>
                  <span className="pt-score-badge is-high" style={{ fontSize: '0.72rem' }}>
                    ✓ {score}/{qList.length} Correct
                  </span>
                </div>

                {qList.map((qz, qi) => {
                  const qKey = `${activeNote.id}::${qi}`
                  const picked = quizAnswer[qKey]
                  const isCorrect = picked === qz.a
                  return (
                    <div key={qKey} style={{ display: 'grid', gap: '0.42rem', paddingTop: qi > 0 ? '0.65rem' : 0, borderTop: qi > 0 ? '1px dashed rgba(27,59,130,0.2)' : 'none' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ font: '800 0.68rem/1 var(--font-ui)', color: '#1B3B82', textTransform: 'uppercase' }}>
                          Q{qi + 1} of {qList.length}
                        </span>
                        {picked !== undefined && <ComicBurst word={isCorrect ? '✓ NAILED IT!' : 'TRY AGAIN!'} tone={isCorrect ? 'cake' : 'oops'} />}
                      </div>
                      <p style={{ margin: 0, font: '400 1.06rem/1.38 var(--font-pen)', color: '#16243E' }}>{qz.q}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {qz.opts.map((opt, oi) => {
                          const sel = picked === oi
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setQuizAnswer((prev) => ({ ...prev, [qKey]: oi }))
                                if (oi === qz.a) sfxBanana()
                                else sfxSplatter()
                              }}
                              style={{
                                padding: '0.4rem 0.78rem',
                                borderRadius: '10px',
                                font: '600 0.78rem/1.2 var(--font-ui)',
                                cursor: 'pointer',
                                background: sel ? (oi === qz.a ? '#16A34A' : '#DC2626') : '#FFFFFF',
                                color: sel ? '#FFFFFF' : '#16243E',
                                border: '1.5px solid rgba(27, 59, 130, 0.3)',
                              }}
                            >
                              {opt}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })()}

          <footer className="pt-paper-sign">
            <div>
              <b>— {activeNote.author || 'Surinder Sir'}</b>
              <span>Vision Success · Authentic Handwritten Ink Archive, Una</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
              {filtered.length > 1 && activeIdx >= 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => setOpenId(filtered[(activeIdx - 1 + filtered.length) % filtered.length].id)}
                    className="pt-copy-btn"
                  >
                    ← Prev Chapter
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(filtered[(activeIdx + 1) % filtered.length].id)}
                    className="pt-copy-btn"
                  >
                    Next Chapter →
                  </button>
                </>
              )}
              <a
                href={wa(`Namaste ${SITE.contactName}! Doubt in handwritten note "${activeNote.chapter}" (${activeNote.klass}): `)}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-paper-wa"
              >
                Ask a doubt on this chapter →
              </a>
            </div>
          </footer>
        </article>
      )}
    </section>
  )
}
