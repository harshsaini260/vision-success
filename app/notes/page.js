import Link from 'next/link'
import { PUBLIC_PEEK_NOTES, PUBLIC_PEEK_PYQ } from '@/lib/notes/publicPreview'
import { NOTE_CATALOG_INDEX } from '@/lib/notes/noteIndex'
import { PYQ_CATALOG_INDEX } from '@/lib/notes/pyqIndex'
import NotesExperience from '@/components/portal/NotesExperience'
import { SITE, wa } from '@/lib/site'

export const metadata = {
  title: 'Best-Of Handwritten Notes & 10-Year Solved Board Papers (Class 10–12 PCMB) — Surinder Sir',
  description:
    'Sample Surinder Sir’s custom-handwriting Class 10–12 PCMB notes and 2016–2025 Solved Board Question Papers with diagrams. Enrolled Vision Success scholars unlock the complete vault.',
  alternates: { canonical: '/notes' },
}

export default function HandwrittenNotesPage() {
  return (
    <div
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'linear-gradient(180deg, var(--ink) 0%, var(--ink-2) 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Hero */}
        <header className="text-center space-y-3">
          <span className="section-tag inline-block">✍ Surinder Sir Desk Archive · Concept &amp; Memory Lab</span>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Handwritten <span className="text-gold-shimmer">Notes Vault</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Explore our connected <strong className="text-amber-300">Organic Chemistry Superhighway</strong>,
            switch any notebook into <strong className="text-sky-300">Zero-Jargon Story Mode</strong>,
            sample {PUBLIC_PEEK_NOTES.length} Best-Of chapters, flip active-recall flashcards &amp; play 12 interactive labs.
            Enrolled scholars with a Student or Parent Login ID unlock all {NOTE_CATALOG_INDEX.length} full-marks Class 10–12 PCMB chapters!
          </p>
        </header>

        {/* Genuine Handwriting Font Showcase Strip */}
        <div
          className="rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: '#FDF9EC',
            backgroundImage: 'repeating-linear-gradient(180deg, transparent 0, transparent 31px, rgba(27,59,130,0.10) 31px, rgba(27,59,130,0.10) 32px)',
            border: '1px solid #E2D5B5',
            borderLeft: '5px solid #B8322E',
            color: '#1B3B82',
          }}
        >
          <div className="space-y-1 min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: '#B8322E' }}>
              Authentic Gel-Pen Typeface · Surinder Sir Hand v2.0 · Story &amp; Flashcard Mode
            </div>
            <p className="text-lg sm:text-2xl m-0" style={{ fontFamily: 'var(--font-pen)', letterSpacing: '0.015em', color: '#1B3B82' }}>
              Read Story Mode, Flip Flashcards &amp; Solve Step-by-Step · Unlock All {NOTE_CATALOG_INDEX.length} Exam Chapters Inside!
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/playground"
              className="px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap"
              style={{ background: '#FACC15', color: '#422006' }}
            >
              🧪 12 Study Games
            </Link>
            <Link
              href="/notes?tab=cards"
              className="px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap"
              style={{ background: '#0369A1', color: '#FDF9EC' }}
            >
              ⚡ Flashcard Sprint
            </Link>
            <Link
              href="/portal?role=student"
              className="px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap"
              style={{ background: '#1B3B82', color: '#FDF9EC' }}
            >
              🎓 Student Login
            </Link>
            <Link
              href="/portal?role=parent"
              className="px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap"
              style={{ background: '#B8322E', color: '#FDF9EC' }}
            >
              👨‍👩‍👦 Parent Login
            </Link>
          </div>
        </div>

        {/* Interactive Cozy Notes & 10-Year Board PYQ Peek + Science Arcade */}
        <NotesExperience
          previewNotes={PUBLIC_PEEK_NOTES}
          catalogIndex={NOTE_CATALOG_INDEX}
          previewPyq={PUBLIC_PEEK_PYQ}
          pyqCatalogIndex={PYQ_CATALOG_INDEX}
        />

        {/* CTA Strip */}
        <div
          className="rounded-2xl p-6 text-center space-y-3"
          style={{ background: 'rgba(var(--accent-rgb),0.07)', border: '1px solid rgba(var(--accent-rgb),0.2)' }}
        >
          <p className="text-sm text-gray-300 max-w-lg mx-auto">
            Enrolled students get custom batch unlocks, printed handouts at the desk, and direct
            doubt clearing inside classes capped at 15 students.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/appointment" className="btn-gold px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold">
              Book Free Demo Class
            </Link>
            <a
              href={wa(`Namaste ${SITE.contactName}! I was reading your Handwritten Notes on visionsuccessuna.com — I want to join classes.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
            >
              💬 Message {SITE.contactName}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
