'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { wa } from '@/lib/site'

/* ─── THE OPENING ───
   The first thing after the masthead. It replaced a video, and it has to
   earn that — so it does the one thing a film cannot do in three
   seconds: tell a visitor something about their own life they had not
   thought of.

   The line is not about us. Almost every student in this district is
   handed the same three futures — engineering, medicine, a government
   job — and told that is the list. It is not the list. Naming the count
   out loud ("three roads leave this town / we teach the other five") is
   a claim specific enough to be checked, and the eight names sit
   directly underneath so it can be, immediately.

   No video, no autoplay, no waiting. Type and a rule, which paint on the
   first frame. */

const DOORS = ['NDA', 'Merchant Navy', 'JEE', 'NEET', 'Class 9–12 Boards', 'CUET', 'Foundation 9–10', 'Govt Exams']

export default function Opening() {
  return (
    <section
      className="relative overflow-hidden grain"
      style={{
        background: 'linear-gradient(180deg, var(--ink) 0%, var(--ink-2) 100%)',
        borderBottom: '1px solid var(--hairline)',
      }}
      aria-label="What we teach"
    >
      <div className="max-w-4xl mx-auto px-5 py-12 md:py-16 text-center">
        <motion.p
          initial={{ opacity: 0, transform: 'translateY(10px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="eyebrow"
        >
          Vision Success · Una, Himachal Pradesh
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, transform: 'translateY(14px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
          className="mt-5 text-3xl sm:text-4xl md:text-6xl leading-[1.06] text-white"
        >
          Three roads leave this town.
          <br />
          <span className="text-gold-shimmer">We master eight — from Boards to the Uniform.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="mt-5 text-sm md:text-base max-w-xl mx-auto leading-relaxed"
          style={{ color: 'var(--bone-dim)' }}
        >
          Specialists in NDA, Merchant Navy, JEE, NEET, and Class 9–12 Boards — taught in person by
          NIT Hamirpur faculty who focus on results over hype.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, transform: 'translateY(10px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.45, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="mt-7 flex flex-wrap justify-center gap-2"
        >
          {DOORS.map((d, idx) => (
            <motion.span
              key={d}
              initial={{ opacity: 0, transform: 'translateY(8px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.36, delay: 0.24 + idx * 0.035, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ transform: 'translateY(-2px)' }}
              className="px-3.5 py-1.5 rounded-full text-[11px] md:text-xs font-semibold tracking-wide transition-colors hover:border-[var(--accent)]"
              style={{
                color: 'var(--bone)',
                background: 'rgba(232,240,247,0.05)',
                border: '1px solid var(--hairline)',
              }}
            >
              {d}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.32, ease: [0.23, 1, 0.32, 1] }}
          className="mt-5 text-xl md:text-2xl inline-block"
          style={{ fontFamily: 'var(--font-hand)', letterSpacing: '0.015em', color: 'var(--accent-light)', transform: 'rotate(-1.2deg)' }}
        >
          “Concepts crystal clear hon toh exam koi bhi ho, pen rukega nahi.” — Surinder Sir
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.36, ease: [0.23, 1, 0.32, 1] }}
          className="mt-7 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link href="/start" className="btn-gold text-center">
            Which one is mine? — free plan
          </Link>
          <Link href="/fees" className="btn-ghost text-center">
            See the fees
          </Link>
        </motion.div>

        <p className="mt-5 text-[11px]" style={{ color: 'var(--bone-dim)' }}>
          Two minutes. No phone call. Nothing to sign.
        </p>
      </div>
    </section>
  )
}
