import Link from 'next/link'
import { CRASH, CRASH_PATH } from '@/lib/crash'
import { rupees } from '@/lib/fees'
import Scribble from '@/components/Scribble'
import './crash.css'

/* The homepage's door to /crash-course, straight under the opening.
   shortcut: always shown, take it out (or swap it) after the course starts on 8 December. */
export default function CrashBand() {
  return (
    <section className="ccb" aria-labelledby="ccb-title">
      <Link href={CRASH_PATH} className="ccb-card">
        <img src={`/video/${CRASH.film}-poster.jpg`} alt="" width="720" height="1280" loading="lazy" decoding="async" className="ccb-img" />
        <div className="ccb-copy">
          <p className="cc-kicker">Class 10 &amp; 12 · Starts {CRASH.startLabel}</p>
          <h2 id="ccb-title" className="ccb-title">Board Crash Course</h2>
          <p className="ccb-line">1 month · full syllabus revision · {CRASH.mocks} mock tests checked on the board pattern</p>
          <p className="ccb-price"><b>{rupees(CRASH.price)}</b> <Scribble color="gold" rotate={-3} size="lg">per subject</Scribble></p>
          <span className="cc-btn cc-btn--gold ccb-btn">See the course →</span>
        </div>
      </Link>
    </section>
  )
}
