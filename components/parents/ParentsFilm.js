import Link from 'next/link'
import PhoneFilm from '@/components/film/PhoneFilm'
import { SITE, STUDIO, wa } from '@/lib/site'
import { CRASH_PATH } from '@/lib/crash'
import Icon from '@/components/Icon'
import Scribble from '@/components/Scribble'
import './parents.css'

/* ─── FOR PARENTS (#parents) — "has anyone truly evaluated your child?" ───
   The homepage's parents' section opens here, between "Why families in Una
   trust us" and "Parents ask, we answer". The film is the parents ad
   (Desktop\parents ad\parents_ad.py): the question to Class 10 & 12
   parents, and Surinder Sir's answer, "Haanji, maine kiya hai."
   What is claimed is what the owner gave on 28 November 2026 and what is
   said on camera: NIT Hamirpur alumnus, 12+ years teaching, has checked
   real board exam papers, and the crash course's three mock tests are
   evaluated under his personal guidance. */

const FILM = 'parents-evaluate'
const PROOF = [
  ['NIT Hamirpur', 'alumnus · B.Tech'],
  ['12+ years', 'teaching in Una'],
  ['Board papers', 'has checked real board exam papers'],
]
const PHOTOS = [
  ['class-board', 'Surinder Sir working through the slope of a line on the whiteboard'],
  ['class-room', 'Surinder Sir teaching coordinate geometry to a small batch at Vision Success, Una'],
  ['class-point', 'Surinder Sir pointing to the working on the whiteboard as his class follows'],
]
const WA_EVAL = wa(
  `Namaste ${SITE.contactName}! I am the parent of a Class ___ student. I want my child truly evaluated before the boards — please tell me about the Board Crash Course.`
)

export default function ParentsFilm() {
  return (
    <section id="parents" className="pf" aria-labelledby="pf-title">
      <div className="cc-wrap pf-grid">
        <div className="pf-copy">
          <p className="cc-kicker">For parents · Class 10 &amp; 12</p>
          <h2 id="pf-title" className="pf-title">
            Has anyone ever <em>truly evaluated</em> your child?
          </h2>
          <p className="pf-answer">
            <Scribble color="red" rotate={-3} size="lg">“Haanji, maine kiya hai.”</Scribble>
            <span>— Surinder Sir</span>
          </p>
          <p className="cc-body">
            Reading the chapter is not the same as writing the answer the way a board examiner marks it. Surinder Sir has
            checked real board exam papers. In the Board Crash Course, all three of your child’s mock tests are evaluated
            under his personal guidance, so every silly mistake is caught before the final.
          </p>
          <ul className="pf-proof">
            {PROOF.map(([b, s]) => (
              <li key={b}>
                <b>{b}</b>
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <div className="cc-ctas">
            <a className="cc-btn cc-btn--gold whatsapp-cta" href={WA_EVAL} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp Surinder Sir
            </a>
            <Link className="cc-btn cc-btn--ghost" href={CRASH_PATH}>
              See the Board Crash Course <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
        <PhoneFilm
          stem={FILM}
          label="Kya aapke bachche ko kabhi kisi ne truly evaluate kiya hai? Surinder Sir: Haanji, maine kiya hai. NIT Hamirpur alumnus, 12+ years of teaching, has checked real board exam papers."
        />
      </div>
      <div className="cc-wrap">
        <ul className="pf-photos" aria-label="In class with Surinder Sir">
          {PHOTOS.map(([name, alt]) => (
            <li key={name}>
              <img src={`/images/surinder/${name}-640.webp`} alt={alt} width="640" height="853" loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
      {/* the third film: Surinder Sir hands his students the mic (Desktop\documentary ad\doc_ad.py) */}
      <div className="cc-wrap pf-grid pf-second">
        <div className="pf-copy">
          <p className="cc-kicker">Unscripted · in their own words</p>
          <h3 className="pf-title pf-title--sm">
            Don’t take our word for it. <em>Ask our students.</em>
          </h3>
          <p className="cc-body">
            Surinder Sir handed his students the mic and asked what they really think: of his teaching, of the teachers,
            of Vision Success. This is what they said.
          </p>
          <p className="pf-credit">Directed by {STUDIO.founder}</p>
        </div>
        <PhoneFilm
          stem="unscripted"
          label="Unscripted: Surinder Sir asks his students what they think. Sir, aapka teaching style kaafi accha hai. Yahan ke teachers bahut acche hain, acchi education dete hain."
          listen="Hear the students"
        />
      </div>
    </section>
  )
}
