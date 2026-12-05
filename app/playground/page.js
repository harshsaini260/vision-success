import Link from 'next/link'
import ScienceArcade from '@/components/arcade/ScienceArcade'

export const metadata = {
  title: 'Cartoon Science Playground & Mini-Games — Vision Success, Una',
  description:
    'Interactive Bouncing Molecules Chemistry Reactor, Biology Piece-of-Cake Cell & DNA Zipper Game, ACME Physics Projectile Cannon, and 45s Banana Blitz Quiz.',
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
          <span className="section-tag inline-block">🧪 Minion Lab · ACME Physics · Piece of Cake Bio</span>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Concept <span className="text-gold-shimmer">Playground</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Watch molecules jump &amp; snap together, unzip DNA strands, fire the ACME spring cannon,
            and race the 45-second Banana Blitz — making PCM &amp; PCB concepts stick effortlessly.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <Link href="/notes" className="btn-gold px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold">
              ✍ Open Harsh Sir&apos;s Handwritten Notes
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
