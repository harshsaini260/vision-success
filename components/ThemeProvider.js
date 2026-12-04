'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'

/* Every accent is calibrated on obsidian-sapphire ink: rich bullion gold,
   warm saffron, royal violet, emerald, sapphire, and garnet. Dedicated
   light and dark metallic stops prevent washed-out hues at any setting. */
export const THEMES = [
  { id: 'gold',    label: 'Imperial Gold',    color: '#E5C158', light: '#FAE6A2', dark: '#B38B2D', r: 229, g: 193, b: 88  },
  { id: 'saffron', label: 'Burnished Saffron', color: '#E68A3E', light: '#FFC285', dark: '#B35E18', r: 230, g: 138, b: 62  },
  { id: 'royal',   label: 'Royal Violet',     color: '#916EC9', light: '#C7AFF0', dark: '#62429C', r: 145, g: 110, b: 201 },
  { id: 'emerald', label: 'Imperial Emerald', color: '#45A87F', light: '#87E0BA', dark: '#287656', r: 69,  g: 168, b: 127 },
  { id: 'sky',     label: 'Sapphire Blue',    color: '#4F98D4', light: '#96CCF9', dark: '#2C699E', r: 79,  g: 152, b: 212 },
  { id: 'crimson', label: 'Royal Garnet',     color: '#D44D5D', light: '#F5919C', dark: '#9B2B39', r: 212, g: 77,  b: 93  },
]

function applyTheme(id) {
  const t = THEMES.find((x) => x.id === id) || THEMES[0]
  const root = document.documentElement
  root.style.setProperty('--accent', t.color)
  root.style.setProperty('--accent-rgb', `${t.r}, ${t.g}, ${t.b}`)
  root.style.setProperty('--accent-light', t.light)
  root.style.setProperty('--accent-dark', t.dark)
  root.setAttribute('data-theme', id)
}

const ThemeCtx = createContext({ theme: 'gold', themes: THEMES, setTheme: () => {} })

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState('gold')

  useEffect(() => {
    const saved = localStorage.getItem('vs-theme') || 'gold'
    setThemeState(saved)
    applyTheme(saved)
  }, [])

  const setTheme = (id) => {
    setThemeState(id)
    localStorage.setItem('vs-theme', id)
    applyTheme(id)
  }

  /* Reduce Motion (Apple HIG). framer-motion ignores the system setting
     unless told otherwise, and this site animates dozens of sections with
     it. reducedMotion="user" makes every one of them drop movement —
     slides, lifts, scales — for anyone who has turned Reduce Motion on,
     while keeping the fades that carry no motion. One line, whole site. */
  return (
    <MotionConfig reducedMotion="user">
      <ThemeCtx.Provider value={{ theme, themes: THEMES, setTheme }}>{children}</ThemeCtx.Provider>
    </MotionConfig>
  )
}

export const useTheme = () => useContext(ThemeCtx)
