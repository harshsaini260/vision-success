'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { normalizeLoginIdentifier } from '@/components/pass/studentLifecycle'
import { wa } from '@/lib/site'

/* ─── THE MENU ───
   Everything on the site, from the right-hand corner, in one panel — now
   crowned with an instant Student & Parent Login Portal right inside the drawer. */

const GROUPS = [
  {
    head: 'Study with us',
    items: [
      ['/portal?role=student', 'Student login portal', '50 detailed notes, 150+ flashcards & 12 labs'],
      ['/portal?role=parent', 'Parent live portal', 'In and out times, classes, fees, live'],
      ['/notes', 'Handwritten notes & Story Mode', 'Class 10–12 PCMB · Easy stories + flashcards'],
      ['/crash-course', 'Board Crash Course', '1 month · from 8 Dec · ₹5,000/subject'],
      ['/defence', 'NDA · Air Force · Navy', 'The uniform — from Una'],
      ['/merchant-navy', 'Merchant Navy roadmap', 'After Class 12 · IMU-CET · free'],
      ['/courses', 'All courses', 'Every program on one screen'],
      ['/fees', 'Fees', 'Published in full'],
      ['/enroll', 'Enrol', 'Start the paperwork'],
    ],
  },
  {
    head: 'See the proof',
    items: [
      ['/surinder', 'The Surinder', 'A Vision Success documentary'],
      ['/reviews', 'Reviews', 'Wanted posters & 12 films'],
      ['/stories', 'Documentary', 'Films from inside the room'],
      ['/blog', 'Journal', 'What we actually think'],
    ],
  },
  {
    head: 'Take something free',
    items: [
      ['/playground', '12 Science & Maths games', 'Trig lab, circuits, pH beaker, trap busters & chef'],
      ['/notes?tab=cards', 'Flashcard active recall', 'Flip key cards with hints across PCMB'],
      ['/notes?tab=organic', 'Organic reaction highway', 'Trace any compound-to-compound synthesis'],
      ['/start', 'Free study plan', 'Two minutes, no phone call'],
      ['/materials', 'Free library', 'Notes, papers, cheat sheets'],
      ['/appointment', 'Free demo class', 'Sit in before you decide'],
    ],
  },
  {
    head: 'Talk to us',
    items: [
      ['/schools', 'For schools', 'Free seminar for your students'],
      ['/college', 'Career survey', 'Five questions, a certificate'],
    ],
  },
]

export default function NavMenu() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [role, setRole] = useState('student') // 'student' | 'parent'
  const [quickOpen, setQuickOpen] = useState(false)
  const [loginId, setLoginId] = useState('')
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [user, setUser] = useState(null)

  const btnRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => onAuthStateChanged(auth, (u) => setUser(u || null)), [])

  useEffect(() => {
    if (!open) return
    const place = () => {
      const b = btnRef.current?.getBoundingClientRect()
      if (b) panelRef.current?.style.setProperty('--menu-top', `${Math.round(b.bottom + 10)}px`)
    }
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, { passive: true })

    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() }
    }
    const onClick = (e) => {
      if (panelRef.current?.contains(e.target) || btnRef.current?.contains(e.target)) return
      setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [open])

  const handleQuickLogin = async (e) => {
    e.preventDefault()
    if (!loginId.trim() || !pw) return
    setBusy(true)
    setErr('')
    try {
      await signInWithEmailAndPassword(auth, normalizeLoginIdentifier(loginId), pw)
      setQuickOpen(false)
      setPw('')
      setOpen(false)
      router.push(role === 'parent' ? '/portal?role=parent' : '/portal?role=student')
    } catch (error) {
      const code = error?.code || ''
      setErr(
        {
          'auth/invalid-credential': 'Incorrect Login ID or password.',
          'auth/too-many-requests': 'Too many tries. Wait 1 minute.',
          'auth/network-request-failed': 'Check internet connection.',
        }[code] || 'Could not sign in — verify ID & password.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`nav-menu-btn ${open ? 'is-open' : ''}`}
      >
        <span className="nav-menu-bars" aria-hidden>
          <i /><i /><i />
        </span>
        <span className="hidden sm:inline">Menu</span>
      </button>

      <div
        ref={panelRef}
        className={`nav-menu-panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-label="Site Menu and Portal Login"
        aria-hidden={!open}
      >
        {/* Student & Parent Login Dock — immediately accessible from corner menu */}
        <div className="nav-portal-dock">
          {user ? (
            <div className="nav-portal-row">
              <div className="min-w-0">
                <div className="nav-portal-kicker">✓ Signed In · Live Scholar &amp; Guardian Access</div>
                <div className="nav-portal-sub">{user.email?.replace(/@vision\.local$/i, '') || 'Portal Active'}</div>
              </div>
              <div className="nav-portal-btns">
                <Link
                  href="/portal"
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="nav-portal-pill is-gold"
                >
                  Open Portal →
                </Link>
                <Link
                  href="/notes"
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="nav-portal-pill"
                >
                  ✍ Notes Vault
                </Link>
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => signOut(auth)}
                  className="nav-portal-pill"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="nav-portal-row">
                <div>
                  <div className="nav-portal-kicker">Student &amp; Parent Login Portal</div>
                  <div className="nav-portal-sub">Sign in right here for 50 Handwritten Notes, Organic Map, Live Gate &amp; Passes</div>
                </div>
                <div className="nav-portal-btns">
                  <button
                    type="button"
                    tabIndex={open ? 0 : -1}
                    onClick={() => { setRole('student'); setQuickOpen(true); setErr('') }}
                    className={`nav-portal-pill ${quickOpen && role === 'student' ? 'is-gold' : ''}`}
                  >
                    🎓 Student Login
                  </button>
                  <button
                    type="button"
                    tabIndex={open ? 0 : -1}
                    onClick={() => { setRole('parent'); setQuickOpen(true); setErr('') }}
                    className={`nav-portal-pill ${quickOpen && role === 'parent' ? 'is-gold' : ''}`}
                  >
                    👨‍👩‍👦 Parent Login
                  </button>
                  <Link
                    href="/portal"
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className="nav-portal-pill"
                  >
                    Full Page →
                  </Link>
                </div>
              </div>

              {quickOpen && (
                <form onSubmit={handleQuickLogin} className="nav-portal-form">
                  <div className="nav-portal-form-head">
                    <span>
                      {role === 'parent' ? '👨‍👩‍👦 Parent Live Tracking & Fee Portal Sign-In' : '🎓 Student Full Notes, PYQ & Games Sign-In'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuickOpen(false)}
                      className="text-xs text-gray-400 hover:text-white cursor-pointer"
                      aria-label="Close inline login"
                    >
                      ✕ Close
                    </button>
                  </div>
                  {err && <p className="nav-portal-err" role="alert">{err}</p>}
                  <div className="nav-portal-inputs">
                    <input
                      type="text"
                      required
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      placeholder={role === 'parent' ? 'Parent Login ID / Email' : 'Student ID (e.g. aditi.10)'}
                      autoComplete="username"
                      autoCapitalize="none"
                      autoCorrect="off"
                      tabIndex={open ? 0 : -1}
                    />
                    <input
                      type="password"
                      required
                      value={pw}
                      onChange={(e) => setPw(e.target.value)}
                      placeholder="Password"
                      autoComplete="current-password"
                      tabIndex={open ? 0 : -1}
                    />
                    <button
                      type="submit"
                      disabled={busy}
                      tabIndex={open ? 0 : -1}
                      className="btn-gold px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer"
                    >
                      {busy ? 'Checking…' : 'Sign In →'}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        <div className="nav-menu-grid">
          {GROUPS.map((g, gi) => (
            <div key={g.head} className="nav-menu-col">
              <div className="nav-menu-head">{g.head}</div>
              {g.items.map(([href, label, hint], ii) => (
                <Link
                  key={href}
                  href={href}
                  role="menuitem"
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="nav-menu-item"
                  style={{ transitionDelay: open ? `${60 + gi * 40 + ii * 30}ms` : '0ms' }}
                >
                  <span className="nav-menu-label">{label}</span>
                  <span className="nav-menu-hint">{hint}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="nav-menu-foot">
          <span>Near Old Bus Stand, Una · Mon–Sat, 9–2</span>
          <a
            href={wa('Hello — I found you through your website.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-xs px-5 py-2.5 whatsapp-cta"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </div>
  )
}
