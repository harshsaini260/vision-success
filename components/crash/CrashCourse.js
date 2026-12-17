'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import PhoneFilm from '@/components/film/PhoneFilm'
import { PassCard } from '@/components/pass/VisionPass'
import { crashPass, newCode, passUrl, PASS_PATH } from '@/lib/pass'
import { saveLead, trackLead } from '@/lib/leads'
import { SITE, wa } from '@/lib/site'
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

/* Reserving a seat: the booking goes to the admin's Appointments, the seat ticket (a Vision Pass, kind 'crash') is made
   on the spot and shown here, and WhatsApp carries the ticket link to the institute. A ticket that will not save never
   blocks the booking: saveLead falls back to WhatsApp. */
function Picker() {
  const classes = Object.keys(CRASH.subjects)
  const [klass, setKlass] = useState(classes[1])
  const [picked, setPicked] = useState(['Maths'])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [trap, setTrap] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [ticket, setTicket] = useState(null)
  const list = CRASH.subjects[klass]
  const chosen = useMemo(() => picked.filter((x) => list.includes(x)), [picked, list])
  const toggle = (x) => setPicked((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]))

  const reserve = async (e) => {
    e.preventDefault()
    if (trap) return
    const n = name.trim(), ph = phone.replace(/\D/g, '').slice(-10)
    if (n.length < 2) return setErr('Your name, please.')
    if (!/^[6-9]\d{9}$/.test(ph)) return setErr('A 10-digit mobile number, please.')
    if (!chosen.length) return setErr('Pick at least one subject.')
    setErr('')
    setBusy(true)
    const code = newCode()
    const pass = crashPass(code, { fullName: n, klass, subjects: chosen, startLabel: CRASH.startLabel })
    let made = null
    try {
      const [{ doc, setDoc }, { db }] = await Promise.all([import('firebase/firestore'), import('@/lib/firebase')])
      await setDoc(doc(db, 'passes', code), pass)
      made = pass
    } catch (e2) {
      console.error('Seat ticket not saved:', e2)
    }
    const course = `${CRASH.name} — ${klass}: ${chosen.join(', ')}`
    const msg = `Namaste ${SITE.contactName}! I have reserved a seat in the ${CRASH.name} (starts ${CRASH.startLabel}).\n` +
      `Name: ${n}\nPhone: ${ph}\n${klass}: ${chosen.join(', ')} (${rupees(CRASH.price * chosen.length)})` + (made ? `\nMy ticket: ${passUrl(code)}` : '')
    await saveLead('appointments', {
      fullName: n, phone: ph, currentClass: klass, course, preferredDate: CRASH.start.slice(0, 10), preferredTime: '',
      source: 'crash-course', ...(made ? { passCode: code } : {}),
    }, msg)
    trackLead('crash_course_seat', { value: CRASH.price * chosen.length, currency: 'INR' })
    setTicket({ pass: made, msg })
    setBusy(false)
  }

  if (ticket) {
    return (
      <div className="cc-picker cc-ticket" aria-live="polite">
        <p className="cc-kicker">Seat reserved</p>
        {ticket.pass ? (
          <>
            <PassCard p={ticket.pass} compact />
            <a className="cc-btn cc-btn--gold cc-btn--wide" href={`${PASS_PATH}/${ticket.pass.code}`}>Open my ticket — print it or add it to Google Wallet</a>
          </>
        ) : (
          <p className="cc-body">Your seat request is in. We will call you to confirm.</p>
        )}
        <a className="cc-btn cc-btn--ghost cc-btn--wide" href={wa(ticket.msg)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> Confirm on WhatsApp
        </a>
        <p className="cc-ticket-note">Pay the course fee at the desk when you join; the desk stamps your ticket. Questions: {SITE.phoneDisplay}.</p>
      </div>
    )
  }
  return (
    <form className="cc-picker" onSubmit={reserve} noValidate>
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
      <div className="cc-fields">
        <label>
          <span>Student&rsquo;s name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required maxLength={60} />
        </label>
        <label>
          <span>Mobile (WhatsApp)</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" required maxLength={14} />
        </label>
        <input className="cc-trap" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} aria-hidden />
      </div>
      {err && <p className="cc-err" role="alert">{err}</p>}
      <button type="submit" className="cc-btn cc-btn--gold cc-btn--wide" disabled={busy}>
        {busy ? 'Reserving…' : <>Reserve my seat &amp; get my ticket</>}
      </button>
      <a className="cc-wa-alt" href={waReserve(klass, chosen)} target="_blank" rel="noopener noreferrer">or reserve on WhatsApp</a>
    </form>
  )
}

export default function CrashCourse() {
  const days = useDaysLeft()
  const started = days !== null && days <= 0
  const reduce = useReducedMotion()
  const P = PHOTO.close
  const ease = [0.23, 1, 0.32, 1]
  const reveal = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-40px' },
          transition: { duration: 0.45, delay: Math.min(delay, 0.24), ease },
        }
  return (
    <div className="cc">
      {/* ── the first screen: what, when, how much, how to say yes ── */}
      <section className="cc-hero" aria-labelledby="cc-title">
        <div className="cc-wrap cc-hero-grid">
          <motion.div
            className="cc-hero-copy"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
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
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
          >
            <PhoneFilm stem={CRASH.film} label="Surinder Sir on the Board Crash Course: 1 month, full syllabus revision, 3 mock tests checked on the board pattern" />
          </motion.div>
        </div>
      </section>

      {/* ── why: the two problems, in his words ── */}
      <section className="cc-sec" aria-labelledby="cc-why">
        <div className="cc-wrap">
          <motion.div {...reveal()}>
            <p className="cc-kicker">Why a crash course</p>
            <h2 id="cc-why" className="cc-h2">The syllabus is not the only thing between you and the marks.</h2>
          </motion.div>
          <div className="cc-pains">
            {PAINS.map((p, i) => (
              <motion.figure key={p.big} className="cc-pain" {...reveal(i * 0.08)}>
                <b>{p.big}</b>
                <blockquote>“{p.quote}”</blockquote>
                <figcaption>— Surinder Sir</figcaption>
                <p>{p.line}</p>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── what you get ── */}
      <section className="cc-sec cc-sec--alt" aria-labelledby="cc-get">
        <div className="cc-wrap">
          <motion.div {...reveal()}>
            <p className="cc-kicker">What one month gets you</p>
            <h2 id="cc-get" className="cc-h2">Revise everything. Write it three times. Get every mistake caught.</h2>
          </motion.div>
          <ol className="cc-gets">
            {GETS.map((g, i) => (
              <motion.li key={g.k} {...reveal(i * 0.06)}>
                <span className="cc-gets-k">{g.k}</span>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </motion.li>
            ))}
          </ol>
          <p className="cc-mocks" aria-hidden>
            {Array.from({ length: CRASH.mocks }, (_, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { opacity: 0, y: 18, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: i === 0 ? -6 : i === 2 ? 6 : 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.07 }}
              >
                MOCK<b>{i + 1}</b>
              </motion.span>
            ))}
          </p>
        </div>
      </section>

      {/* ── what it costs, for your subjects ── */}
      <section id="price" className="cc-sec" aria-labelledby="cc-cost">
        <div className="cc-wrap cc-cost-grid">
          <motion.div {...reveal()}>
            <p className="cc-kicker">What it costs</p>
            <h2 id="cc-cost" className="cc-h2">{rupees(CRASH.price)} per subject. Only the subjects you need.</h2>
            <p className="cc-body">
              Class 10: Maths and Science. Class 12: Maths, Physics, Chemistry and Biology. One month from {CRASH.startLabel},
              {' '}{CRASH.mocks} mock tests, every one checked on the board pattern.
            </p>
            <p className="cc-hand"><Scribble color="gold" rotate={-2} size="lg">Syllabus adhoora hai? Abhi bhi time hai.</Scribble></p>
          </motion.div>
          <motion.div {...reveal(0.08)}>
            <Picker />
          </motion.div>
        </div>
      </section>

      {/* ── who checks the work ── */}
      <section className="cc-sec cc-sec--alt" aria-labelledby="cc-who">
        <div className="cc-wrap cc-who">
          <motion.img
            {...reveal()}
            src={img(P.name, 640)}
            srcSet={srcSet(P.name, P.widths)}
            sizes="(min-width: 900px) 380px, 70vw"
            width={P.w}
            height={P.h}
            alt="Surinder Singh, founder and maths teacher at Vision Success, Una"
            loading="lazy"
            decoding="async"
          />
          <motion.div {...reveal(0.08)}>
            <p className="cc-kicker">Who checks your mock tests</p>
            <h2 id="cc-who" className="cc-h2">Surinder Sir. Personally.</h2>
            <p className="cc-body">
              B.Tech from NIT Hamirpur and thirteen-plus years teaching in Una; Vision Success is rated 4.9 on Google.
              Your mock tests are evaluated under his personal guidance.
            </p>
            <Link href={SURINDER_PATH} className="cc-link">Watch The Surinder <Icon name="arrowRight" size={15} /></Link>
          </motion.div>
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
