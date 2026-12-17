import Link from 'next/link'
import ScienceArcade from '@/components/arcade/ScienceArcade'

export const metadata = {
  title: 'Cartoon Science, Maths & Organic Playground (12 Interactive Labs) — Vision Success, Una',
  description:
    'Play 12 interactive Board/JEE/NEET learning labs: Organic Compound Chef, Surinder Sir Trig Triplet Lab, Live Series/Parallel Bulbs Circuit, pH & 5-Salt Color Lab, Board Trap Busters, Optics Ray Bench, Calculus Hunter, VSEPR, Molecules, DNA Zipper, ACME Cannon & 45s Banana Blitz.',
  alternates: { canonical: '/playground' },
}

export default function PlaygroundPage() {
  return (
    <div
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'linear-gradient(180deg, var(--ink) 0%, var(--ink-2) 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-7">
        <header className="text-center space-y-3">
          <span className="section-tag inline-block">🧪 12 Interactive Study Games · Organic · Trig · Circuits · pH · Traps</span>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Concept <span className="text-gold-shimmer">Playground</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Build Series/Parallel circuits, flip angles with Surinder Sir&apos;s 7·24·25 Trig Lab, mix pH salts,
            bust Board examiner traps, cook organic compounds &amp; beat the 45s Banana Blitz!
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <Link href="/notes" className="btn-gold px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold">
              ✍ Open Surinder Sir&apos;s Handwritten Notes
            </Link>
            <Link href="/portal" className="btn-ghost px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold">
              🎓 Student &amp; Parent Portal →
            </Link>
          </div>
        </header>

        <ScienceArcade />
      </div>
    </div>
  )
}
