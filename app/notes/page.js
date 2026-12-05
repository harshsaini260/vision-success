import Link from 'next/link'
import { MASTER_NOTES } from '@/lib/handwrittenNotes'
import NotesExperience from '@/components/portal/NotesExperience'
import { SITE, wa } from '@/lib/site'

export const metadata = {
  title: 'Handwritten Notes & Cartoon Science Labs (Class 10–12 PCM & PCB) — Harsh Saini',
  description:
    'Read Class 10, 11, and 12 Physics, Chemistry, Mathematics, and Biology handwritten revision notes in Harsh Saini’s own handwriting font with fountain-pen diagrams, quick-check MCQs, and interactive science mini-games.',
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
          <span className="section-tag inline-block">✍ Harsh Saini Desk Archive · Cartoon Concept Lab</span>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Handwritten <span className="text-gold-shimmer">Notes Vault</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Every chapter from Class 10 to 12 (Physics, Chemistry, Maths &amp; Biology) — written
            in Harsh Saini’s custom handwriting font with diagrams, Piece-of-Cake analogies, quick
            MCQs, and live interactive simulators right below.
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
              Authentic Gel-Pen Typeface · Harsh Saini Hand v1.0
            </div>
            <p className="text-lg sm:text-2xl m-0" style={{ fontFamily: 'var(--font-pen)', letterSpacing: '0.015em', color: '#1B3B82' }}>
              Class 10–12 PCM &amp; PCB · Pick Any Notebook, Crack the Quiz &amp; Play Live Labs!
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/playground"
              className="px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap"
              style={{ background: '#FACC15', color: '#422006' }}
            >
              🧪 Concept Arcade
            </Link>
            <Link
              href="/portal"
              className="px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap"
              style={{ background: '#1B3B82', color: '#FDF9EC' }}
            >
              Student Portal →
            </Link>
          </div>
        </div>

        {/* Interactive Notes + Science Arcade */}
        <NotesExperience notes={MASTER_NOTES} />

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
