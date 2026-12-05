'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sfxBoing } from '@/lib/sfx'

/* ─── CARTOON LAB CREW & LOONEY SPRING PROPS ───
   Original yellow goggled "Banana Lab Crew" critters + Pola partner accents
   and comic starburst effects with squash-and-stretch spring physics. */

const PROPS = {
  chem: '🧪',
  bio: '🧬',
  phys: '🚀',
  banana: '🍌',
  wealth: '💰',
}

export function LabBuddy({
  mood = 'chem',
  line = 'Belo! Molecules ready to jump & bond!',
  twoEyes = true,
  size = 76,
  onPoke,
}) {
  const [boingKey, setBoingKey] = useState(0)

  const poke = () => {
    sfxBoing()
    setBoingKey((k) => k + 1)
    onPoke?.()
  }

  return (
    <div className="inline-flex items-center gap-3 min-w-0 max-w-full">
      <motion.button
        key={boingKey}
        type="button"
        onClick={poke}
        aria-label="Poke Lab Assistant"
        initial={{ scaleX: 1.18, scaleY: 0.82 }}
        animate={{ scaleX: 1, scaleY: 1, y: [0, -7, 0] }}
        whileHover={{ scale: 1.07, rotate: [-2, 3, -2, 0] }}
        whileTap={{ scaleX: 1.24, scaleY: 0.76 }}
        transition={{ type: 'spring', stiffness: 420, damping: 14 }}
        className="relative shrink-0 cursor-pointer select-none focus:outline-none"
        style={{ width: size, height: Math.round(size * 1.15) }}
      >
        <svg viewBox="0 0 100 116" className="w-full h-full overflow-visible drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
          {/* Wild hair tufts */}
          <path d="M 42 13 Q 34 3 29 7 M 50 11 L 50 1 M 58 13 Q 66 3 71 7" stroke="#182234" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          {/* Pill body (sunshine yellow) */}
          <defs>
            <linearGradient id={`lb-body-${mood}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE853" />
              <stop offset="65%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <rect x="22" y="12" width="56" height="84" rx="28" fill={`url(#lb-body-${mood})`} stroke="#92400E" strokeWidth="2.2" />
          {/* Denim overalls */}
          <path d="M 22 63 L 78 63 L 78 72 C 78 88 66 96 50 96 C 34 96 22 88 22 72 Z" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M 23 56 L 34 65 M 77 56 L 66 65" stroke="#1D4ED8" strokeWidth="6" strokeLinecap="round" />
          <rect x="39" y="68" width="22" height="14" rx="5" fill="#1E40AF" stroke="#1E3A8A" strokeWidth="1.5" />
          <circle cx="50" cy="75" r="4" fill="#FACC15" />
          {/* Goggle strap */}
          <rect x="20" y="29" width="60" height="8" rx="3" fill="#1E293B" />
          {/* Silver goggles */}
          {twoEyes ? (
            <>
              <circle cx="39" cy="33" r="11.5" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
              <circle cx="61" cy="33" r="11.5" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
              <circle cx="39" cy="33" r="7.8" fill="#FFFFFF" />
              <circle cx="61" cy="33" r="7.8" fill="#FFFFFF" />
              <circle cx="40.5" cy="33" r="3.8" fill="#451A03" />
              <circle cx="59.5" cy="33" r="3.8" fill="#451A03" />
              <circle cx="41.8" cy="31.5" r="1.4" fill="#FFFFFF" />
              <circle cx="60.8" cy="31.5" r="1.4" fill="#FFFFFF" />
            </>
          ) : (
            <>
              <circle cx="50" cy="33" r="14" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
              <circle cx="50" cy="33" r="9.5" fill="#FFFFFF" />
              <circle cx="51" cy="33" r="4.6" fill="#451A03" />
              <circle cx="52.5" cy="31.2" r="1.8" fill="#FFFFFF" />
            </>
          )}
          {/* Happy grin */}
          <path d="M 38 51 Q 50 61 62 51" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M 41 53 Q 50 57 59 53" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Little boots */}
          <ellipse cx="38" cy="99" rx="8" ry="5" fill="#0F172A" />
          <ellipse cx="62" cy="99" rx="8" ry="5" fill="#0F172A" />
          {/* Holding lab prop */}
          <text x="74" y="64" fontSize="22">{PROPS[mood] || '🍌'}</text>
        </svg>
      </motion.button>

      {line && (
        <div
          className="relative rounded-2xl px-3.5 py-2 text-xs sm:text-sm font-semibold leading-snug min-w-0"
          style={{
            background: '#FEF9C3',
            color: '#422006',
            border: '2px solid #FACC15',
            boxShadow: '0 6px 18px rgba(0,0,0,0.32)',
            fontFamily: 'var(--font-pen, var(--font-ui))',
          }}
        >
          <span
            aria-hidden
            className="hidden sm:block absolute -left-2 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45"
            style={{ background: '#FEF9C3', borderLeft: '2px solid #FACC15', borderBottom: '2px solid #FACC15' }}
          />
          {line}
        </div>
      )}
    </div>
  )
}

export function ComicBurst({ word = 'BOING!', tone = 'gold', show = true }) {
  const palette = {
    gold: { bg: '#FACC15', bd: '#713F12', fg: '#422006' },
    zap: { bg: '#38BDF8', bd: '#0C4A6E', fg: '#082F49' },
    cake: { bg: '#4ADE80', bd: '#14532D', fg: '#052E16' },
    oops: { bg: '#FB7185', bd: '#881337', fg: '#FFF1F2' },
  }[tone] || { bg: '#FACC15', bd: '#713F12', fg: '#422006' }

  return (
    <AnimatePresence>
      {show && (
        <motion.span
          initial={{ scale: 0.2, rotate: -18, opacity: 0 }}
          animate={{ scale: 1, rotate: -4, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 460, damping: 14 }}
          className="inline-block px-3 py-1 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider select-none"
          style={{
            background: palette.bg,
            border: `2px solid ${palette.bd}`,
            color: palette.fg,
            boxShadow: `3px 3px 0 ${palette.bd}`,
          }}
        >
          {word}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

export function LooneyOutroBadge({ title = "THAT'S ALL FOLKS!", sub = 'Concept Unlocked · Piece of Cake!' }) {
  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      className="rounded-2xl p-4 text-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle, #7F1D1D 0%, #450A0A 52%, #1C0808 100%)',
        border: '3px solid #FACC15',
        boxShadow: '0 14px 36px rgba(0,0,0,0.6), inset 0 0 0 4px rgba(250,204,21,0.3)',
      }}
    >
      <div className="text-xl sm:text-2xl font-bold text-[#FEF08A]" style={{ fontFamily: 'var(--font-pen, var(--font-display))', letterSpacing: '0.04em' }}>
        {title}
      </div>
      <div className="text-xs text-amber-200 font-semibold mt-0.5">{sub}</div>
    </motion.div>
  )
}
