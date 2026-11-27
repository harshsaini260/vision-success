'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import useFilm from '@/components/film/useFilm'
import { filmFiles } from '@/lib/films'
import { CRASH, PAINS, GETS, CRASH_FAQ, WA_ROADMAP, waReserve } from '@/lib/crash'
import { PHOTO, img, srcSet, SURINDER_PATH } from '@/lib/surinder'
import { rupees } from '@/lib/fees'
import Icon from '@/components/Icon'
import Scribble from '@/components/Scribble'
import './crash.css'

/* ─── /crash-course — the page the ads land on ───
   One job: a Class 10 or 12 student (or their parent) arrives from an ad
   and, within a screen, knows what it is, what it costs, when it starts,
   and how to say yes. Everything below the first screen is the case for it,
   in the order a parent asks: why, what you get, what it costs for my
   subjects, who checks the work, the questions. Every fact is lib/crash.js. */

function useDaysLeft() {
  const [d, setD] = useState(null)   // null on the server: the date line renders without a count
  useEffect(() => {
    const ms = new Date(CRASH.start).getTime() - Date.now()
    setD(Math.ceil(ms / 86400000))
  }, [])
  return d
}

function Film() {
  const files = filmFiles(CRASH.film)
  const film = useFilm(files, { threshold: 0.3 })
  return (
    <figure className="cc-film">
      <div className="cc-phone">
        <video
          ref={film.ref}
          poster={files.poster}
          muted
          loop
          playsInline
          preload="none"
          onClick={film.toggle}
          aria-label="Surinder Sir on the Board Crash Course: 1 month, full syllabus revision, 3 mock tests checked on the board pattern"
        />
        <button type="button" className={`cc-sound ${film.sound ? 'is-on' : ''}`} onClick={film.listen} aria-pressed={film.sound}>
          <Icon name={film.sound ? 'speaker' : 'speakerOff'} size={15} />
          <span>{film.sound ? 'Sound on' : 'Hear Surinder Sir'}</span>
        </button>
        <span className="cc-progress" aria-hidden><i style={{ transform: `scaleX(${film.progress})` }} /></span>
      </div>
    </figure>
  )
}

function Picker() {
  const classes = Object.keys(CRASH.subjects)
  const [klass, setKlass] = useState(classes[1])
  const [picked, setPicked] = useState(['Maths'])
  const list = CRASH.subjects[klass]
  const chosen = useMemo(() => picked.filter((x) => list.includes(x)), [picked, list])
  const toggle = (x) => setPicked((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]))
  return (
    <div className="cc-picker">
      <div className="cc-seg" role="radiogroup" aria-label="Your class">
        {classes.map((c) => (
          <button key={c} type="button" role="radio" aria-checked={klass === c} className={klass === c ? 'is-on' : ''} onClick={() => setKlass(c)}>
            {c}
          </button>
        ))}
      </div>
      <fieldset className="cc-subjects">
        <legend>Pick your subjects</legend>
        {list.map((x) => (
          <label key={x} className={chosen.includes(x) ? 'is-on' : ''}>
            <input type="checkbox" checked={chosen.includes(x)} onChange={() => toggle(x)} />
            <span>{x}</span>
            <small>{rupees(CRASH.price)}</small>
          </label>
        ))}
      </fieldset>
      <div className="cc-total" aria-live="polite">
        <span>{chosen.length} subject{chosen.length === 1 ? '' : 's'}</span>
        <b>{rupees(CRASH.price * chosen.length)}</b>
      </div>
      <a className="cc-btn cc-btn--gold cc-btn--wide" href={waReserve(klass, chosen)} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" size={18} /> Reserve my seat
      </a>
    </div>
  )
}

export default function CrashCourse() {
  const days = useDaysLeft()
  const started = days !== null && days <= 0
  const P = PHOTO.close
  return (
    <div className="cc">
      {/* ── the first screen: what, when, how much, how to say yes ── */}
      <section className="cc-hero" aria-labelledby="cc-title">
        <div className="cc-wrap cc-hero-grid">
          <div className="cc-hero-copy">
            <p className="cc-kicker">Class 10 &amp; 12 · {CRASH.boards} · Una</p>
            <h1 id="cc-title" className="cc-title">
              Board Crash Course
              <span>1 month. Full syllabus. {CRASH.mocks} mock tests.</span>
            </h1>
            <div className="cc-price">
              <b>{rupees(CRASH.price)}</b>
              <Scribble color="gold" rotate={-3} size="lg">per subject</Scribble>
            </div>
            <p className="cc-when">
              <Icon name="calendar" size={16} /> Starts {CRASH.startLabel}
              {days !== null && !started && <em> · {days} day{days === 1 ? '' : 's'} to go</em>}
              {started && <em> · already started — WhatsApp to ask about joining</em>}
            </p>
            <div className="cc-ctas">
              <a className="cc-btn cc-btn--gold" href="#price"><Icon name="arrowRight" size={16} /> Pick your subjects</a>
              <a className="cc-btn cc-btn--ghost" href={WA_ROADMAP} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={17} /> Free syllabus roadmap
              </a>
            </div>
          </div>
          <Film />
        </div>
      </section>

      {/* ── why: the two problems, in his words ── */}
      <section className="cc-sec" aria-labelledby="cc-why">
        <div className="cc-wrap">
          <p className="cc-kicker">Why a crash course</p>
          <h2 id="cc-why" className="cc-h2">The syllabus is not the only thing between you and the marks.</h2>
          <div className="cc-pains">
            {PAINS.map((p) => (
              <figure key={p.big} className="cc-pain">
                <b>{p.big}</b>
                <blockquote>“{p.quote}”</blockquote>
                <figcaption>— Surinder Sir</figcaption>
                <p>{p.line}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── what you get ── */}
      <section className="cc-sec cc-sec--alt" aria-labelledby="cc-get">
        <div className="cc-wrap">
          <p className="cc-kicker">What one month gets you</p>
          <h2 id="cc-get" className="cc-h2">Revise everything. Write it three times. Get every mistake caught.</h2>
          <ol className="cc-gets">
            {GETS.map((g) => (
              <li key={g.k}>
                <span className="cc-gets-k">{g.k}</span>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </li>
            ))}
          </ol>
          <p className="cc-mocks" aria-hidden>
            {Array.from({ length: CRASH.mocks }, (_, i) => <span key={i}>MOCK<b>{i + 1}</b></span>)}
          </p>
        </div>
      </section>

      {/* ── what it costs, for your subjects ── */}
      <section id="price" className="cc-sec" aria-labelledby="cc-cost">
        <div className="cc-wrap cc-cost-grid">
          <div>
            <p className="cc-kicker">What it costs</p>
            <h2 id="cc-cost" className="cc-h2">{rupees(CRASH.price)} per subject. Only the subjects you need.</h2>
            <p className="cc-body">
              Class 10: Maths and Science. Class 12: Maths, Physics, Chemistry and Biology. One month from {CRASH.startLabel},
              {' '}{CRASH.mocks} mock tests, every one checked on the board pattern.
            </p>
            <p className="cc-hand"><Scribble color="gold" rotate={-2} size="lg">Syllabus adhoora hai? Abhi bhi time hai.</Scribble></p>
          </div>
          <Picker />
        </div>
      </section>

      {/* ── who checks the work ── */}
      <section className="cc-sec cc-sec--alt" aria-labelledby="cc-who">
        <div className="cc-wrap cc-who">
          <img
            src={img(P.name, 640)}
            srcSet={srcSet(P.name, P.widths)}
            sizes="(min-width: 900px) 380px, 70vw"
            width={P.w}
            height={P.h}
            alt="Surinder Singh, founder and maths teacher at Vision Success, Una"
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="cc-kicker">Who checks your mock tests</p>
            <h2 id="cc-who" className="cc-h2">Surinder Sir. Personally.</h2>
            <p className="cc-body">
              B.Tech from NIT Hamirpur and thirteen-plus years teaching in Una; Vision Success is rated 4.9 on Google.
              Your mock tests are evaluated under his personal guidance.
            </p>
            <Link href={SURINDER_PATH} className="cc-link">Watch The Surinder <Icon name="arrowRight" size={15} /></Link>
          </div>
        </div>
      </section>

      {/* ── the questions ── */}
      <section className="cc-sec" aria-labelledby="cc-faq">
        <div className="cc-wrap cc-wrap--narrow">
          <p className="cc-kicker">Questions parents ask</p>
          <h2 id="cc-faq" className="cc-h2">Before you WhatsApp us</h2>
          <dl className="cc-faq">
            {CRASH_FAQ.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── the last word ── */}
      <section className="cc-final" aria-labelledby="cc-last">
        <div className="cc-wrap">
          <h2 id="cc-last" className="cc-h2">Boards are close. One month is enough to change the paper you write.</h2>
          <div className="cc-ctas cc-ctas--center">
            <a className="cc-btn cc-btn--gold" href="#price">Pick your subjects — {rupees(CRASH.price)} each</a>
            <Link className="cc-btn cc-btn--ghost" href="/appointment">Book a free demo class</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
