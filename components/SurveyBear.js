'use client'

/* ─── SURVEY POLA — engraved pen-art host ───
   Displays our fountain-pen Pola engraving with subtle hover/cheer lift,
   sparkles on progress, and a discreet paw-cover badge on sensitive fields. */

import { motion, AnimatePresence } from 'framer-motion'

export default function SurveyBear({ expression = 'happy', size = 132 }) {
  const shy = expression === 'shy'
  const cheer = expression === 'cheer'

  return (
    <div className="relative inline-flex items-center justify-center survey-bear" style={{ width: size, height: size }}>
      <AnimatePresence>
        {cheer && (
          <>
            {[['-6%', '6%', 0], ['86%', '2%', 0.1], ['92%', '70%', 0.2], ['-4%', '64%', 0.3]].map(([l, t, d], i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 1, 0], scale: [0.4, 1.1, 0.6], y: -6 }}
                transition={{ duration: 1, delay: d, repeat: Infinity, repeatDelay: 0.4 }}
                className="absolute text-sm pointer-events-none"
                style={{ left: l, top: t }}
                aria-hidden
              >
                ✨
              </motion.span>
            ))}
          </>
        )}
      </AnimatePresence>

      <motion.div
        animate={cheer ? { rotate: [0, -3, 3, 0], y: [0, -5, 0] } : { rotate: 0, y: [0, -3, 0] }}
        transition={cheer ? { duration: 0.7, repeat: Infinity } : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <img
          src="/images/pola/pola-ink-gold.webp"
          alt="Pola pen-art mascot"
          width={size}
          height={size}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            filter: shy ? 'brightness(0.88)' : 'drop-shadow(0 8px 18px rgba(var(--accent-rgb), 0.25))',
          }}
          draggable={false}
        />

        {shy && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -bottom-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
            style={{
              background: 'var(--ink-3)',
              border: '1px solid rgba(var(--accent-rgb), 0.45)',
              color: 'var(--accent-light)',
            }}
          >
            🙈 Eyes closed!
          </motion.span>
        )}
      </motion.div>
    </div>
  )
}
