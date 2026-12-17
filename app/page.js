'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
/* Firebase is loaded lazily (inside effects/submits) so the homepage
   first paint never waits for it — elegance is also speed. */
import { COURSES } from '@/lib/courses'
import { SITE, wa } from '@/lib/site'
import { POSTS, questionOfTheDay } from '@/lib/blog'
import QuickLeadForm from '@/components/QuickLeadForm'
import BattlefieldPopup from '@/components/BattlefieldPopup'
import PolarBuddy from '@/components/PolarBuddy'
import Scribble from '@/components/Scribble'
import StudentStories from '@/components/StudentStories'
import ProofRail from '@/components/ProofRail'
import ConceptRail from '@/components/ConceptRail'
import Opening from '@/components/Opening'

const daysTo = (ms, from = Date.now()) => Math.max(1, Math.ceil((ms - from) / 86400000))
import FreedomOffer from '@/components/FreedomOffer'
import Creed from '@/components/Creed'
import DefenceHero from '@/components/defence/DefenceHero'
import BriefingRoom from '@/components/defence/BriefingRoom'
import HomeOpening from '@/components/surinder/HomeOpening'
import NdaProof from '@/components/cadets/NdaProof'
import ChildrensDay from '@/components/ChildrensDay'
import CrashBand from '@/components/crash/CrashBand'
import ParentsFilm from '@/components/parents/ParentsFilm'
import { BEST_NDA_FAQ } from '@/lib/cadets'
import Motto from '@/components/Motto'
import SystemShowcase from '@/components/SystemShowcase'
import { playFanfare } from '@/lib/fanfare'
import { sfxPop, sfxNope, sfxWhoosh, sfxChime } from '@/lib/sfx'
import Icon from '@/components/Icon'

/* ─── CONSTANTS ─── */
/* Trust bar (brief C8) — static values, not counters */
const TRUST_STATS = [
  { big: '7+', label: 'NDA Officers Trained', icon: '🎖️' },
  { big: 'NIT', label: 'Hamirpur Faculty', icon: '🎓' },
  { big: '90%+', label: 'Board Results', icon: '🏆' },
  { big: '4.9★', label: 'Google Rating', icon: '⭐' },
]

/* Homepage FAQ (brief D3) — rendered below AND emitted as FAQPage schema */
const HOME_FAQS = [
  BEST_NDA_FAQ,
  {
    q: 'Which courses does Vision Success Una offer?',
    a: 'NDA coaching is our flagship (written + SSB). We also run Merchant Navy (IMU CET), JEE Mains & Advanced, NEET, CUET, and Class 9–12 Board coaching for HPBOSE and CBSE — plus focused subject tuition for Maths, Physics, Chemistry, and Biology.',
  },
  {
    q: 'Is there Physics, Chemistry and Biology coaching in Una?',
    a: 'Yes — we offer Physics coaching (Class 11–12, JEE/NEET level), Chemistry coaching (Physical, Organic, Inorganic), and Biology coaching (Botany + Zoology, NEET-focused) in Una, Himachal Pradesh. Both CBSE and HP Board students are welcome.',
  },
  {
    q: 'Is there NDA coaching in Una, HP?',
    a: 'Yes — we specialize in NDA coaching in Una. Our NIT Hamirpur faculty covers the complete written NDA Maths syllabus with shortcut techniques, GAT preparation, previous year papers, and SSB interview training.',
  },
  {
    q: 'Do you offer CUET coaching near Una?',
    a: 'Yes — Vision Success provides CUET coaching for domain subjects (Maths, Physics, Chemistry, Biology) and the General Test. Ideal for students targeting DU, BHU, JNU, and other top central universities.',
  },
  {
    q: 'Is Merchant Navy coaching available in Una?',
    a: 'Yes — we offer IMU CET Merchant Navy entrance coaching (Maths, Physics, English, aptitude). We are one of very few institutes in Himachal Pradesh offering this.',
  },
  {
    q: 'How much are the fees?',
    a: 'Fees are never fixed at Vision Success — they are negotiated based on your ability and financial situation. As a guide: Class 10 around ₹1,500–2,000/month, Class 11–12 Science ₹2,000–3,500/month, JEE/NEET/NDA ₹3,000–5,000/month. No capable student is ever turned away because of money.',
  },
  {
    q: 'Is there a free demo class available?',
    a: 'Yes — every new student gets a free demo class. No payment required. Call or WhatsApp us to schedule your demo.',
  },
  {
    q: 'Do students from Amb, Bangana and Haroli come to Vision Success?',
    a: 'Yes — we have students from Una, Amb, Bangana, Haroli, Daulatpur, Mehatpur, and nearby areas. We are near the Old Bus Stand, so HRTC bus commutes are easy.',
  },
]

const HOME_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const GALLERY = [
  { src: '/images/award1.jpg', fallback: '/images/gallery-award1.svg', alt: 'NDA Mug Award Ceremony', caption: 'Rewarding Excellence', emoji: '🎖️' },
  { src: '/images/nda-mug.jpg', fallback: '/images/gallery-nda.svg', alt: 'NDA Mug', caption: 'NDA Proud', emoji: '🏅' },
  { src: '/images/group.jpg', fallback: '/images/gallery-group.svg', alt: 'Students Group Photo', caption: 'Our Champions', emoji: '🎓' },
  { src: '/images/award2.jpg', fallback: '/images/gallery-award2.svg', alt: 'Student Achievement', caption: 'Sweet Success', emoji: '🏆' },
  { src: '/images/birthday.jpg', fallback: '/images/gallery-birthday.svg', alt: 'Birthday Celebration', caption: 'Family Vibes', emoji: '🎂' },
  { src: '/images/banner.jpg', fallback: '/images/gallery-banner.svg', alt: 'Vision Success Banner', caption: 'Vision Success', emoji: '⭐' },
]

const TICKER_ITEMS = [
  '⚓ Merchant Navy (IMU-CET) Coaching in Una',
  '🎖️ 7+ NDA Officers Trained',
  '🎓 NIT Hamirpur Faculty',
  '🩺 50+ MBBS Admissions',
  '⭐ 4.9★ Google Rating',
  '🏆 90%+ Board Results',
  '👥 Small Batches — Max 15',
  '🎁 Free Demo Class Available',
  '🎖️ It Is Never Too Late To Be Great',
]

/* ─── STARS BACKGROUND — client-only, performance-aware ───
   Old version spawned 80 animated DOM nodes on every device.
   Now: 28 on desktop, 14 on phones, 0 when the user prefers
   reduced motion. Same vibe, fraction of the cost. */
function Stars() {
  const [stars, setStars] = useState([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const count = window.innerWidth < 768 ? 14 : 28
    setStars(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 4 + 2,
        delay: Math.random() * 5,
      }))
    )
  }, [])

  return (
    <div className="stars-bg pointer-events-none" aria-hidden>
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            background: 'white',
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
      {/* occasional shooting stars — only when motion is welcome */}
      {stars.length > 0 && (
        <>
          <div className="meteor" style={{ top: '12%', left: '70%' }} />
          <div className="meteor" style={{ top: '28%', left: '35%', animationDelay: '4.5s' }} />
        </>
      )}
    </div>
  )
}

/* ─── FADE IN WRAPPER ─── */
function FadeIn({ children, delay = 0, direction = 'up' }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 18 : direction === 'down' ? -18 : 0,
      x: direction === 'left' ? 18 : direction === 'right' ? -18 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  }

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.24), ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ─── ROTATING OUTCOME — the destination keeps changing ─── */
const FORGE_WORDS = ['THE NDA', 'MERCHANT NAVY', 'IIT-JEE', 'AIIMS NEET', 'BOARD 95%+', 'A SARKARI JOB']

function RotatingWord() {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((v) => (v + 1) % FORGE_WORDS.length), 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="inline-block align-bottom" style={{ minWidth: '6ch' }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={FORGE_WORDS[i]}
          initial={{ y: '0.55em', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-0.55em', opacity: 0 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          className="inline-block text-gold-shimmer"
        >
          {FORGE_WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ─── LIVE PULSE — a green-dot status that rotates TRUE facts ───
   Honest "alive" feel without a fake occupancy counter. */
const PULSE_FACTS = [
  'NIT Hamirpur faculty leading Maths, Physics & strategy in Una',
  '7+ students now serve as NDA officers',
  '50+ MBBS admissions from this classroom',
  'Dedicated Merchant Navy (IMU-CET) & NDA SSB desk in Una',
  'Small batches — never more than 15 students',
]
function LivePulse() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((v) => (v + 1) % PULSE_FACTS.length), 3200)
    return () => clearInterval(id)
  }, [])
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full pl-3 pr-4 py-1.5 max-w-full"
      style={{ background: 'rgba(111,170,122,0.1)', border: '1px solid rgba(111,170,122,0.35)' }}
    >
      <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
        <span className="absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping" style={{ background: '#6FAA7A' }} />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ background: '#6FAA7A' }} />
      </span>
      <span className="text-[11px] sm:text-xs text-gray-300 truncate" style={{ minWidth: 0 }}>
        <span className="font-bold text-olive-400" style={{ color: '#6FAA7A' }}>LIVE ·</span>{' '}
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="inline-block"
          >
            {PULSE_FACTS[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}

/* ─── TWO ENDINGS — the button that refuses to let you settle ─── */
function TwoEndings() {
  const [shaking, setShaking] = useState(false)
  const [nopeIdx, setNopeIdx] = useState(-1)
  const NOPE = ['😏 Really?', '🙅 Wrong button.', '😤 We both know better.', "🚪 It's the other one."]

  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <button
        type="button"
        onClick={() => {
          sfxNope()
          setShaking(true)
          setNopeIdx((v) => v + 1)
        }}
        onAnimationEnd={() => setShaking(false)}
        className={`inline-flex items-center justify-center px-7 py-4 rounded-xl text-base font-bold uppercase tracking-wider ${shaking ? 'shake-no' : ''}`}
        style={{
          fontFamily: 'var(--font-display)',
          border: '2px solid rgba(59,51,37,0.55)',
          color: 'rgba(59,51,37,0.75)',
          background: 'transparent',
        }}
      >
        {nopeIdx < 0 ? '😴 Stay comfortable' : NOPE[nopeIdx % NOPE.length]}
      </button>
      <Link
        href="/enroll"
        onClick={() => sfxWhoosh()}
        className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base animate-pulse-gold"
      >
        🚀 Claim Your Free Demo Class
      </Link>
    </div>
  )
}

/* ─── DEADLINE STRIP — every dream has a deadline ───
   Live days-left chips for the four big exams, soonest first.
   Urgency is the hook; each chip links to its battle plan. */
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

function DeadlineStrip() {
  const [items, setItems] = useState(null)

  useEffect(() => {
    const now = Date.now()
    const fmt = (iso) => {
      const d = new Date(`${iso}T08:00:00+05:30`)
      return `${String(d.getDate()).padStart(2, '0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
    }
    const fromCourse = (id, emoji, label, href) => {
      const c = COURSES.find((x) => x.id === id)
      const exam = c?.exams?.find((e) => new Date(`${e.date}T08:00:00+05:30`).getTime() > now)
      if (!exam) return null
      return {
        id, emoji, label, href,
        days: daysTo(new Date(`${exam.date}T08:00:00+05:30`).getTime(), now),
        date: fmt(exam.date),
        expected: (exam.note || '').includes('expected'),
      }
    }
    setItems(
      [
        fromCourse('nda', '🎖️', 'NDA WRITTEN', '/courses/nda'),
        fromCourse('jee', '⚙️', 'JEE MAINS', '/courses/jee'),
        fromCourse('neet', '🩺', 'NEET UG', '/courses/neet'),
        fromCourse('merchant-navy', '⚓', 'IMU-CET NAVY', '/merchant-navy'),
      ]
        .filter(Boolean)
        .sort((a, b) => a.days - b.days)
    )
  }, [])

  return (
    <section
      className="py-12 md:py-16 px-4 relative overflow-hidden"
      style={{ background: 'var(--ink)', borderBottom: '1px solid rgba(var(--accent-rgb),0.12)' }}
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-8">
            <h2
              className="text-3xl md:text-5xl font-semibold text-white leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ⏳ EVERY DREAM HAS A{' '}
              <span style={{ color: '#E8A24C', textShadow: '0 0 20px rgba(232,162,76,0.28)' }}>DEADLINE</span>
            </h2>
            <p className="text-gray-500 text-xs md:text-sm mt-2">
              Live countdowns. No exam waits for anyone. Tap yours. →
            </p>
          </div>
        </FadeIn>

        <div className="flex lg:grid lg:grid-cols-4 gap-3 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 lg:mx-0 lg:px-0 lg:overflow-visible">
          {(items || []).map((ex, i) => (
            <Link
              key={ex.id}
              href={ex.href}
              className={`glass-card glass-card-hover rounded-2xl p-4 flex-shrink-0 snap-center min-w-[164px] relative block transition-all duration-300 ${i === 0 ? 'animate-pulse-gold' : ''}`}
              style={i === 0 ? { border: '1.5px solid rgba(var(--accent-rgb),0.55)' } : undefined}
            >
              {i === 0 && (
                <span
                  className="absolute -top-2 right-3 text-[8px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-widest"
                  style={{ background: 'var(--accent)', color: 'var(--ink-2)', fontFamily: 'var(--font-ui)' }}
                >
                  Closest ▸
                </span>
              )}
              <div className="text-xl mb-1">{ex.emoji}</div>
              <div
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2"
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                {ex.label}
              </div>
              <div className="flex items-baseline gap-1">
                <span
                  className="text-4xl font-semibold stat-number leading-none"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  {ex.days}
                </span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">days</span>
              </div>
              <div className="text-[10px] text-gray-500 mt-2">
                {ex.date}
                {ex.expected ? (
                  <span title="estimated date" className="text-gray-600"> · est.*</span>
                ) : (
                  <span title="official date" className="text-gold-400/70"> · official</span>
                )}
              </div>
            </Link>
          ))}
          {!items &&
            [0, 1, 2, 3].map((i) => (
              <div key={i} className="glass-card rounded-2xl p-4 flex-shrink-0 min-w-[164px] h-[130px] opacity-40" />
            ))}
        </div>
        <p className="text-[10px] text-gray-600 mt-3 text-center max-w-md mx-auto leading-relaxed">
          <span className="text-gray-500">*</span> Estimated from last year&apos;s exam cycle — the exact
          date is locked the moment the board announces it.
        </p>
        <p className="text-center mt-2">
          <Scribble color="gold" rotate={-2}>tick tock, dost… ⏳</Scribble>
        </p>
      </div>
    </section>
  )
}

/* ─── THE DREAMERS' MANIFESTO ───
   Retired from the homepage: it made the same argument as <Motto/>, three
   sections above it, and saying it twice made it land less. Kept here
   because the copy is good and it belongs on a page of its own. */
function Manifesto() {
  const LINES = [
    { t: 'Some students in Una are handed three roads.', big: false },
    { t: 'Ours draw a fourth — the one that leaves the map.', big: true },
    { t: 'People call it crazy.', big: false },
    { t: 'We call it Tuesday.', big: true },
  ]
  return (
    <section className="relative overflow-hidden py-12 md:py-16 px-4" style={{ background: 'var(--ink)' }}>
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(var(--accent-rgb),0.09) 0%, transparent 70%)' }}
      />
      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <FadeIn>
          <span
            className="inline-block text-[10px] uppercase tracking-[0.35em] mb-8"
            style={{ fontFamily: 'var(--font-ui)', color: 'rgba(var(--accent-rgb),0.7)' }}
          >
            ✦ The Dreamers&apos; Manifesto ✦
          </span>
        </FadeIn>
        <div className="space-y-3 sm:space-y-4">
          {LINES.map((l, i) => (
            <FadeIn key={l.t} delay={i * 0.15}>
              <p
                className={l.big ? 'text-3xl sm:text-5xl font-semibold leading-tight' : 'text-lg sm:text-2xl text-gray-400 font-semibold'}
                style={l.big ? { fontFamily: 'var(--font-display)' } : undefined}
              >
                {l.big ? <span className="text-gold-shimmer">{l.t}</span> : l.t}
              </p>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.7}>
          <p className="text-gray-400 max-w-xl mx-auto mt-10 leading-relaxed">
            The students who rewrite their whole family&apos;s story are never the &ldquo;realistic&rdquo;
            ones. They&apos;re the ones stubborn enough to believe a small town is a starting line —
            <strong className="text-white"> not a ceiling.</strong>
          </p>
        </FadeIn>
        <FadeIn delay={0.85}>
          <div className="mt-8">
            <Link href="/enroll" className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base animate-pulse-gold">
              🚀 Start Dreaming Louder
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ─── THE SCROLLS TEASER — today's question + latest writing ───
   The question changes on its own each morning, so the homepage is
   never identical two days running. */
function ScrollTeaser() {
  const [q, setQ] = useState(null)
  useEffect(() => { setQ(questionOfTheDay()) }, [])
  const latest = POSTS.slice(0, 2)

  return (
    <section className="section-padding" style={{ background: 'var(--ink-2)' }}>
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-8">
            <span className="section-tag mb-4 inline-block">From The Journal</span>
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              Today&apos;s <span className="text-gold-shimmer">Question</span>
            </h2>
            <p className="text-gray-500 text-sm">A new one every morning. No marks for this one.</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Link href="/blog" className="block group">
            <div
              className="scroll-paper rounded-sm px-6 py-9 sm:px-10 text-center transition-transform duration-300 group-hover:-translate-y-1"
              style={{ transform: 'rotate(-0.6deg)' }}
            >
              <p className="scroll-h" style={{ fontSize: '2rem' }}>
                {q ? q.text : '…'}
              </p>
              <p className="scroll-note mt-5">think about it on the walk home ✎</p>
            </div>
          </Link>
        </FadeIn>

        <FadeIn delay={0.14}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            {latest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="glass-card glass-card-hover rounded-2xl p-4 flex gap-3 transition-all duration-300">
                <span className="text-2xl flex-shrink-0">{p.emoji}</span>
                <span>
                  <span className="block text-sm font-bold text-white mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>
                    {p.title}
                  </span>
                  <span className="block text-[11px] text-gray-500">{p.tag} · {p.readMins} min read</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="text-center mt-5">
            <Link href="/blog" className="text-sm font-bold text-gold-400">📖 Read the blog — or write for it →</Link>
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

/* ─── WHY FAMILIES TRUST US — credibility pillars ───
   Honest, verifiable track record (no invented names, no fake
   reviews). Doubles as social proof while real Google reviews
   accrue, and answers "who is teaching my child?". */
const TRUST_PILLARS = [
  {
    icon: '🎓',
    title: 'NIT Hamirpur Alumni · 13+ Years in Una',
    text: 'Led directly by an NIT Hamirpur alumnus for core Maths, Physics, Chemistry & Strategy. You learn from faculty who cracked tough entrances themselves — not tutors reading from a guidebook.',
  },
  {
    icon: '🎖️',
    title: '7+ officers · 50+ MBBS admissions',
    text: 'Thirteen-plus years of quiet, steady results from a small town in Himachal — real students, real selections, real families who trusted us first.',
  },
  {
    icon: '👥',
    title: 'Never more than 15 to a batch',
    text: 'Small rooms on purpose. Every doubt heard the day it appears, weekly tests, and honest parent updates — your child is known by name, not by roll number.',
  },
]

function TrustPillars() {
  return (
    <section className="section-padding" style={{ background: 'linear-gradient(180deg, #0C1A2E 0%, var(--ink-2) 100%)' }}>
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-10">
            <span className="section-tag mb-4 inline-block">Why Families in Una Trust Us</span>
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              A Track Record, Not a Sales Pitch
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm">
              Before you trust us with your child&apos;s year, here is exactly who we are and what we
              have quietly delivered.
            </p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRUST_PILLARS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-6 h-full text-center md:text-left">
                <div className="text-4xl mb-3">{p.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  {p.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{p.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.15}>
          <div
            className="mt-8 rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
            style={{ background: 'rgba(var(--accent-rgb),0.06)', border: '1px solid rgba(var(--accent-rgb),0.2)' }}
          >
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-1 mb-1">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} className="text-gold-400">{s}</span>
                ))}
                <span className="text-white font-bold ml-2" style={{ fontFamily: 'var(--font-display)' }}>4.9 on Google</span>
              </div>
              <p className="text-xs text-gray-400">
                Studied with us? Your honest words help the next family decide. 🙏
              </p>
            </div>
            <Link href="/reviews" className="btn-ghost px-6 py-3 rounded-xl text-sm flex-shrink-0">
              Read &amp; leave a review →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ─── MAIN PAGE ─── */
export default function HomePage() {
  /* Reviews are fetched by <StudentStories/> itself now, so the
     homepage no longer holds that state or duplicates the read. */
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      {/* FAQPage rich-result schema (brief D3) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_SCHEMA) }}
      />
      <BattlefieldPopup />
      <Stars />

      {/* ─── THE FIRST THING A VISITOR SEES — the documentary's title sequence (lib/surinder.js).
           The man, his name, the motto, and a play button. ─── */}
      <HomeOpening />

      {/* ─── THE BOARD CRASH COURSE — the season's door, straight under the opening (lib/crash.js) ─── */}
      <CrashBand />

      {/* ─── THE PROOF — the motto made good: the cadets and the rank (lib/cadets.js) ─── */}
      <NdaProof />

      {/* ─── CHILDREN'S DAY — the room, on a day that wasn't about marks ─── */}
      <ChildrensDay />

      {/* ─── THE UNIFORM — NDA, Air Force, Navy, Merchant Navy (lib/defence.js) ─── */}
      <DefenceHero motto={false} />
      <BriefingRoom />

      {/* ─── THE CREED — the words this place runs on, before anything else ─── */}
      <Creed />

      {/* ─── THE OPENING ───
           A film used to sit here. It asked a visitor to wait and watch
           before it said anything; this says the whole thing on the first
           frame. The films are still on the site — they are down with the
           reviews, where somebody who is already interested will find
           them. */}
      <Opening />

      {/* ─── PROOF, STILL NEAR THE TOP ───
           The rail belongs here, directly under the opening — only the
           film that used to lead the page has been replaced. Aniket, the
           documentary and the reviews all still arrive before the site
           has asked for anything. */}
      <ProofRail />

      {/* ─── CONCEPT FILMS — what the teaching actually looks like ───
           Straight after the proof: they have just heard students say we
           are good, and this is the evidence of it rather than another
           claim. Grouped by subject so a visitor revising chemistry never
           has to swipe past physics. */}
      <ConceptRail />

      {/* ─── HERO ─── */}
      <section
        className="relative flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, var(--ink) 0%, var(--ink-2) 40%, var(--ink-3) 100%)',
        }}
      >
        {/* BG decorations */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(var(--accent-rgb),0.08) 0%, transparent 70%)',
          }}
        />
        {/* aurora borealis — the polar sky */}
        <div className="aurora" aria-hidden>
          <i /><i /><i />
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
        />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-12 pb-16 md:pt-16 md:pb-24 relative z-10">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            {/* LEFT — the pitch */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-center lg:justify-start gap-3 mb-5"
              >
                {/* Pola says hi */}
                <PolarBuddy size={78} />
                <span className="section-tag">
                  ⚡ &nbsp; 10-Second Promise
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[0.98] mb-4"
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
              >
                <span className="text-white">FROM UNA,</span>
                <br />
                <span className="text-white">TO </span>
                <RotatingWord />
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="text-base md:text-lg text-gray-300 mb-5 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                <span className="text-gold-400 font-semibold">NDA · Merchant Navy · JEE · NEET · Class 9–12 Boards</span> —
                taught under one roof by{' '}
                <span className="text-gold-400 font-semibold">NIT Hamirpur faculty</span> and mentors who build real rankers. No fluff. Just results.
              </motion.p>

              {/* live pulse — honest, rotating, alive */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="mb-6 flex justify-center lg:justify-start"
              >
                <LivePulse />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <a
                  href={wa('Namaste! Vision Success ke baare mein jaanna hai 🙏 (Course: ___, Class: ___)')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-hero whatsapp-cta inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-lg font-bold"
                >
                  <Icon name="whatsapp" size={22} /> WhatsApp Us
                </a>
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="btn-ghost phone-cta inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-lg"
                >
                  <Icon name="phone" size={20} /> Call Now
                </a>
              </motion.div>

              {/* JUMP STRIP — the whole site is three taps away */}
              <motion.nav
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                aria-label="Jump to section"
                className="mt-5 flex flex-wrap gap-2 justify-center lg:justify-start"
              >
                {[
                  { href: '#courses', label: 'Courses' },
                  { href: '#stories', label: 'Student Stories' },
                  { href: '/reviews', label: 'Reviews' },
                  { href: '/stories', label: 'Documentary' },
                  { href: '#visit', label: 'Visit Us' },
                ].map((j) => (
                  <a
                    key={j.href}
                    href={j.href}
                    className="inline-flex items-center min-h-[44px] px-3.5 rounded-full text-[11px] uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent)]"
                    style={{ border: '1px solid var(--hairline)', color: 'var(--bone-dim)' }}
                  >
                    {j.label}
                  </a>
                ))}
              </motion.nav>

              {/* the chai promise — warm, homey, disarming */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="text-sm text-gray-400 mt-4 text-center lg:text-left"
              >
                ☕ Or just visit us — chai and an honest chat, no fees to walk in.
              </motion.p>

              {/* PICK YOUR BATTLEFIELD — instant self-segmentation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="mt-8"
              >
                <p
                  className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-3 text-center lg:text-left"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  What&apos;s your dream? Tap it ↓
                </p>
                <div className="grid grid-cols-2 gap-2 max-w-md mx-auto lg:mx-0 relative">
                  <Scribble
                    color="gold"
                    rotate={-4}
                    size="sm"
                    className="absolute -top-6 right-0 z-10"
                  >
                    pick one… I dare you ✎
                  </Scribble>
                  {[
                    { emoji: '⚓', big: 'MERCHANT NAVY', small: 'IMU-CET · Sponsorship', href: '/merchant-navy', hot: true },
                    { emoji: '🎖️', big: 'DEFENCE', small: 'NDA · SSB', href: '/enroll/nda' },
                    { emoji: '🩺', big: 'MED · ENGG', small: 'NEET · JEE', href: '/courses' },
                    { emoji: '🏛️', big: 'SARKARI', small: 'HP TET · Govt Jobs', href: '/courses/govt-jobs' },
                  ].map((p) => (
                    <Link
                      key={p.big}
                      href={p.href}
                      className="glass-card glass-card-hover rounded-xl px-3 py-3 flex items-center gap-2.5 transition-all duration-300 relative"
                      style={p.hot ? { border: '1px solid rgba(var(--accent-rgb),0.5)' } : undefined}
                    >
                      {p.hot && (
                        <span
                          className="absolute -top-2 right-2 text-[8px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-widest"
                          style={{ background: 'var(--accent)', color: 'var(--ink-2)', fontFamily: 'var(--font-ui)' }}
                        >
                          New
                        </span>
                      )}
                      <span className="text-2xl">{p.emoji}</span>
                      <span className="text-left leading-tight">
                        <span className="block text-sm font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                          {p.big}
                        </span>
                        <span className="block text-[10px] text-gray-400">{p.small}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* RIGHT — real moments, tilted polaroid stack (desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="hidden lg:block relative h-[460px]"
              aria-hidden
            >
              {[
                { src: '/images/group.jpg', fallback: '/images/gallery-group.svg', caption: 'Our champions 🎓', rot: -6, cls: 'top-0 left-0 w-72', dur: 6 },
                { src: '/images/award1.jpg', fallback: '/images/gallery-award1.svg', caption: 'NDA mug ceremony 🎖️', rot: 5, cls: 'top-16 right-0 w-56', dur: 7 },
                { src: '/images/birthday.jpg', fallback: '/images/gallery-birthday.svg', caption: 'Family vibes 🎂', rot: -3, cls: 'bottom-0 left-20 w-64', dur: 8 },
              ].map((p) => (
                <motion.div
                  key={p.src}
                  animate={{ y: [0, -9, 0] }}
                  transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut' }}
                  className={`absolute ${p.cls} rounded-sm p-2 pb-8`}
                  style={{
                    background: '#F5F0E4',
                    transform: `rotate(${p.rot}deg)`,
                    boxShadow: '0 18px 50px rgba(0,0,0,0.55), 0 0 30px rgba(var(--accent-rgb),0.12)',
                  }}
                >
                  <img
                    src={p.src}
                    alt=""
                    loading="eager"
                    className="w-full object-cover"
                    style={{ aspectRatio: '4/3' }}
                    onError={(e) => { e.target.onerror = null; e.target.src = p.fallback }}
                  />
                  <div
                    className="absolute bottom-1.5 left-0 right-0 text-center text-sm font-semibold"
                    style={{ color: '#3B3325', fontFamily: 'var(--font-display)' }}
                  >
                    {p.caption}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* The mobile film strip used to sit here. Removed: the same
              photographs appear in full on the Wall of Moments below, and
              the phone hero was carrying too many competing elements. */}

          {/* QUICK STATS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-6"
          >
            {TRUST_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.6, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 240, damping: 16, delay: 0.7 + i * 0.12 }}
                className="glass-card glass-card-hover rounded-2xl p-4 text-center"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div
                  className="text-3xl font-semibold stat-number"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  {stat.big}
                </div>
                <div className="text-xs text-gray-400 mt-1 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </section>

      {/* ─── THE MOTTO — their sentence, then ours ─── */}
      <Motto />

      {/* ─── EIGHT DECADES — sits straight after the motto because it is
           the same sentence, argued by a country instead of an institute.
           Date-gated: it removes itself on 1 September. ─── */}
      <FreedomOffer />


      {/* ─── ACHIEVEMENT TICKER ─── */}
      <div
        className="py-4 relative overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, var(--accent-light), var(--accent) 45%, var(--accent-dark) 75%, var(--accent))',
          borderTop: '1px solid rgba(255,255,255,0.32)',
          borderBottom: '1px solid rgba(0,0,0,0.35)',
        }}
      >
        <div className="ticker-wrap">
          <div className="ticker-content">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span
                key={i}
                className="inline-block px-8 font-bold text-navy-900 text-sm uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item} &nbsp; ✦ &nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── DEADLINES — URGENCY FIRST ─── */}
      <DeadlineStrip />

      {/* ─── 2026 SYSTEM REEL · JARVIS QR SCAN, PARENT COCKPIT & SURINDER SIR HANDWRITING ─── */}
      <SystemShowcase />

      {/* ─── COURSES — the whole map on one screen ───
           Every door at once so students and parents can immediately tap
           the exam or board batch that fits them. */}
      <section
        id="courses"
        style={{
          scrollMarginTop: 70,
          background: 'linear-gradient(180deg, var(--ink-3) 0%, var(--ink-2) 100%)',
        }}
        className="section-padding relative"
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-8 md:mb-10">
              <span className="section-tag mb-3 inline-block">Our Programs</span>
              <h2
                className="text-3xl md:text-4xl font-semibold text-white mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Eight doors. <span className="text-gold-shimmer">Pick yours.</span>
              </h2>
              <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--bone-dim)' }}>
                Tap any one for its syllabus, batch timings and what it actually costs.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <Link href="/crash-course" className="course-tile course-tile--star">
              <span className="course-tile-emoji" aria-hidden>📚</span>
              <span className="course-tile-badge">BOARDS 9–12</span>
              <span className="course-tile-name">Board Crash Course</span>
              <span className="course-tile-line">Class 10 &amp; 12 — full revision + 3 board-pattern mocks.</span>
            </Link>

            {COURSES.map((c) => (
              <Link
                key={c.id}
                href={`/courses/${c.id}`}
                className={`course-tile${c.featured ? ' course-tile--star' : ''}`}
              >
                <span className="course-tile-emoji" aria-hidden>{c.emoji}</span>
                {c.badge && <span className="course-tile-badge">{c.badge}</span>}
                <span className="course-tile-name">{(c.title || '').replace(' Coaching', '')}</span>
                <span className="course-tile-line">{c.tagline || c.subtitle}</span>
              </Link>
            ))}
          </div>

          <FadeIn>
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/appointment" className="btn-gold px-7 py-3.5 text-sm text-center">
                Book a free demo class
              </Link>
              <Link
                href="/start"
                className="px-7 py-3.5 rounded-full text-sm font-semibold text-center"
                style={{ border: '1px solid rgba(var(--accent-rgb),0.35)', color: 'var(--bone)' }}
              >
                Not sure which? Get a free plan →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── PROOF, EARLY — documentary episodes + student voices ───
           Moved directly under the courses: a visitor deciding whether to
           trust us should not have to scroll past six more sections first. */}
      <div id="stories" style={{ scrollMarginTop: 70 }}>
        <StudentStories />
      </div>

      {/* ─── WALL OF MOMENTS — real photos, polaroid wall ─── */}
      <section className="py-10 md:py-14 px-5 overflow-hidden" style={{ background: 'var(--ink-2)' }}>
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-6">
              <span className="section-tag mb-4 inline-block">Inside Vision Success</span>
              <h2
                className="text-2xl md:text-3xl font-semibold text-white mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                The Wall of Moments
              </h2>
              <p className="text-gray-500 text-sm">Real students. Real celebrations. Tap any photo. 📌</p>
              <p className="mt-1">
                <Scribble color="gold" rotate={-2} size="sm">no stock photos — pinky promise ✎</Scribble>
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {GALLERY.map((photo, i) => (
              <FadeIn key={photo.src} delay={i * 0.07}>
                <button
                  onClick={() => setLightbox(photo)}
                  className="block w-full rounded-sm p-1.5 md:p-2 pb-7 md:pb-9 relative cursor-zoom-in transition-transform duration-300 hover:scale-[1.04] hover:z-10"
                  style={{
                    background: '#F5F0E4',
                    transform: `rotate(${[-2.5, 2, -1.5, 2.5, -2, 1.5][i % 6]}deg)`,
                    boxShadow: '0 12px 34px rgba(0,0,0,0.5)',
                  }}
                  aria-label={`View photo: ${photo.alt}`}
                >
                  {/* gold tape */}
                  <span
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-4 opacity-80"
                    style={{ background: 'rgba(var(--accent-rgb),0.55)', transform: 'translateX(-50%) rotate(-4deg)' }}
                  />
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover"
                    style={{ aspectRatio: '4/3' }}
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = photo.fallback
                    }}
                  />
                  <span
                    className="absolute bottom-1.5 md:bottom-2.5 left-0 right-0 text-center text-[11px] md:text-sm font-semibold"
                    style={{ color: '#3B3325', fontFamily: 'var(--font-display)' }}
                  >
                    {photo.emoji} {photo.caption}
                  </span>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY FAMILIES TRUST US — credibility (shows always) ─── */}
      <TrustPillars />

      {/* ─── FOR PARENTS — "has anyone truly evaluated your child?" (#parents) ─── */}
      <ParentsFilm />

      {/* ─── FAQ ─── */}
      <section className="section-padding" style={{ background: 'var(--ink-2)' }}>
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="section-tag mb-4 inline-block">Parents Ask, We Answer</span>
              <h2
                className="text-4xl md:text-5xl font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Frequently Asked Questions
              </h2>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="space-y-3">
              {HOME_FAQS.slice(0, 6).map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <div className="faq-body">{item.a}</div>
                </details>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── CONTACT + MAP ─── */}
      <section
        id="visit"
        className="section-padding"
        style={{
          /* Both of these used to be separate style props. React keeps
             the last one, so scrollMarginTop was dropped and the Visit Us
             chip in the hero strip scrolled the heading under the
             masthead — the same bug already fixed once on the courses
             section below. One object. */
          scrollMarginTop: 70,
          background: 'linear-gradient(180deg, var(--ink-2) 0%, var(--ink-3) 100%)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="section-tag mb-4 inline-block">Find Us</span>
              <h2
                className="text-4xl md:text-5xl font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Visit Us or Say Hello
              </h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <FadeIn>
              <QuickLeadForm />
            </FadeIn>
            <FadeIn delay={0.1}>
              <div>
                <div className="rounded-2xl overflow-hidden mb-5" style={{ border: '1px solid rgba(var(--accent-rgb),0.2)' }}>
                  <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent(`Vision Success Coaching Institute, ${SITE.address}`)}&output=embed`}
                    width="100%"
                    height="300"
                    style={{ border: 0, display: 'block' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Vision Success Coaching Institute location map"
                  />
                </div>
                <div className="flex flex-col gap-3 text-sm text-gray-300">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">📍</span>
                    <span>{SITE.address}</span>
                  </div>
                  <a href={`tel:${SITE.phoneTel}`} className="phone-cta flex items-center gap-3 hover:text-gold-400 transition-colors">
                    <Icon name="phone" size={22} className="text-gold-400" />
                    <span className="font-semibold">{SITE.phoneDisplay}</span>
                  </a>
                  <a
                    href={wa('Namaste! Institute ke baare mein jaanna hai')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-cta flex items-center gap-3 hover:text-gold-400 transition-colors"
                  >
                    <span className="text-xl">💬</span>
                    <span className="font-semibold">WhatsApp Us</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🕐</span>
                    <span>{SITE.hours}</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        className="section-padding relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, var(--ink-3) 0%, #152C55 100%)',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(var(--accent-rgb),0.08) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-2xl mx-auto relative z-10 pt-24 sm:pt-28">
          <FadeIn>
            <div
              className="paper-note rounded-sm px-5 py-8 sm:px-10 sm:py-10 text-center relative"
              style={{ transform: 'rotate(-0.8deg)' }}
            >
              <span
                aria-hidden
                className="absolute -top-2.5 left-1/2 w-24 h-5 opacity-80"
                style={{ background: 'rgba(var(--accent-rgb),0.55)', transform: 'translateX(-50%) rotate(-2deg)' }}
              />
              <span className="ink-stamp absolute top-4 right-3 sm:right-5" style={{ fontSize: 9 }} aria-hidden>
                BATCH Nº 001
              </span>
              {/* Pola peeks over the top of the notice, pointing at it */}
              <img
                src="/images/pola/pola-3d-left-320.webp"
                srcSet="/images/pola/pola-3d-left-320.webp 320w, /images/pola/pola-3d-left-640.webp 640w"
                sizes="(min-width: 640px) 132px, 104px"
                width="132"
                height="135"
                alt=""
                loading="lazy"
                decoding="async"
                className="cta-pola"
              />
              <span className="cta-pola-say" aria-hidden>
                <Scribble color="gold" rotate={-4} size="lg">Psst… pehli class free hai!</Scribble>
              </span>

              <p
                className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-60 mb-2"
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                ★ Notice · Vision Success · Una ★
              </p>
              <h2
                className="text-6xl sm:text-7xl font-semibold leading-none mb-3"
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}
              >
                WANTED
              </h2>
              <p
                className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] mb-5"
                style={{ color: '#B3402E', fontFamily: 'var(--font-ui)' }}
              >
                15 students ready to earn the rank
              </p>
              <p className="text-sm sm:text-base opacity-80 max-w-md mx-auto leading-relaxed mb-2">
                Reward: <strong>the uniform, white coat, or IIT seat.</strong> NDA, Merchant Navy, JEE, NEET &amp;
                Class 9–12 Boards taught by{' '}
                <strong>NIT Hamirpur alumni</strong>, fees negotiated, excuses not accepted.
              </p>
              <p className="text-sm opacity-70 max-w-md mx-auto leading-relaxed mb-7">
                In five years you'll be telling one of two stories. Pick it now — it takes one tap:
              </p>

              <TwoEndings />

              <p className="mt-4">
                <Scribble color="ink" rotate={-2}>P.S. — the chai is real ☕</Scribble>
              </p>

              <p className="text-[11px] opacity-60 mt-3">
                📞 <a href={`tel:${SITE.phoneTel}`} className="phone-cta font-semibold">{SITE.phoneDisplay}</a>
                &nbsp;·&nbsp;
                <a
                  href={wa('Hi! NDA / Merchant Navy / JEE / NEET / Boards coaching ke baare mein baat karni hai 🚀')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-cta font-semibold underline"
                >
                  💬 WhatsApp us
                </a>
                &nbsp;·&nbsp; {SITE.hours}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── PHOTO LIGHTBOX ─── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 cursor-zoom-out"
            style={{ background: 'rgba(4,9,15,0.92)' }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="rounded-sm p-2 md:p-3 pb-10 md:pb-12 max-w-2xl w-full relative"
              style={{ background: '#F5F0E4', boxShadow: '0 30px 90px rgba(0,0,0,0.8)' }}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full object-contain"
                style={{ maxHeight: '72vh' }}
                onError={(e) => { e.target.onerror = null; e.target.src = lightbox.fallback }}
              />
              <div
                className="absolute bottom-2.5 md:bottom-4 left-0 right-0 text-center text-base md:text-lg font-bold"
                style={{ color: '#3B3325', fontFamily: 'var(--font-display)' }}
              >
                {lightbox.emoji} {lightbox.caption}
              </div>
              <button
                aria-label="Close photo"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full text-white font-bold"
                style={{ background: 'var(--accent)', color: 'var(--ink-2)' }}
                onClick={() => setLightbox(null)}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
