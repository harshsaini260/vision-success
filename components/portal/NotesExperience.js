'use client'

import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { normalizeLoginIdentifier } from '@/components/pass/studentLifecycle'
import HandwrittenReader from '@/components/portal/HandwrittenReader'
import ScienceArcade from '@/components/arcade/ScienceArcade'

export default function NotesExperience({ previewNotes = [], catalogIndex = [], previewPyq = [], pyqCatalogIndex = [] }) {
  const [labId, setLabId] = useState('organic')
  const [unlocked, setUnlocked] = useState(null)
  const [showSignIn, setShowSignIn] = useState(false)
  const [loginId, setLoginId] = useState('')
  const [pw, setPw] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [authErr, setAuthErr] = useState('')
  const [initialMode, setInitialMode] = useState('notes')

  useEffect(() => {
    try {
      const t = new URLSearchParams(window.location.search).get('tab')
      if (t === 'pyq' || t === 'organic' || t === 'cards') setInitialMode(t)
    } catch {}
  }, [])

  const fetchNotesForUser = async (user) => {
    if (!user) { setUnlocked(null); return }
    try {
      const token = await user.getIdToken()
      const res = await fetch('/api/notes', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      })
      if (!res.ok) {
        setUnlocked(null)
        return res.status
      }
      const j = await res.json()
      if (Array.isArray(j.notes)) {
        setUnlocked(j)
        setAuthErr('')
        setShowSignIn(false)
      }
      return 200
    } catch {
      return 500
    }
  }

  useEffect(() => onAuthStateChanged(auth, (u) => {
    if (u) fetchNotesForUser(u)
    else setUnlocked(null)
  }), [])

  const openSignInPanel = () => {
    setShowSignIn(true)
    setAuthErr('')
    setTimeout(() => document.getElementById('cozy-unlock-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60)
  }

  const handleSignIn = async (e) => {
    e.preventDefault()
    if (!loginId.trim() || !pw) return
    setAuthBusy(true)
    setAuthErr('')
    try {
      const email = normalizeLoginIdentifier(loginId)
      const cred = await signInWithEmailAndPassword(auth, email, pw)
      const status = await fetchNotesForUser(cred.user)
      if (status === 403) {
        setAuthErr('Signed in, but no student syllabus pass is linked yet. Ask Surinder Sir to link your batch!')
      } else if (status !== 200) {
        setAuthErr('Could not verify your scholar pass right now. Please try again.')
      }
    } catch (err) {
      const code = err?.code || ''
      setAuthErr(
        {
          'auth/invalid-credential': 'That Login ID and password do not match our batch records.',
          'auth/too-many-requests': 'Too many tries. Please wait a minute and retry.',
          'auth/network-request-failed': 'Check your internet connection and retry.',
        }[code] || 'Invalid Student Login ID or password.',
      )
    } finally {
      setAuthBusy(false)
    }
  }

  const launchLab = (targetLab) => {
    setLabId(targetLab)
    setTimeout(() => document.getElementById('science-arcade')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
  }

  const isEnrolledUnlocked = Boolean(unlocked?.notes?.length)

  return (
    <div className="space-y-6">
      {isEnrolledUnlocked ? (
        <div
          className="rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
          style={{
            background: 'linear-gradient(135deg, rgba(21,128,61,0.18), rgba(250,204,21,0.10))',
            border: '1px solid rgba(34,197,94,0.35)',
          }}
        >
          <div className="space-y-0.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-300">
              ✓ Scholar Pass Verified · Full Syllabus Unlocked
            </span>
            <p className="text-sm sm:text-base font-semibold text-white m-0">
              Welcome back, {unlocked.studentName || 'Scholar'} — {unlocked.notes.length} Handwritten Notebooks Open ({unlocked.role === 'admin' ? 'Admin Master' : `${unlocked.noteClass || ''} ${unlocked.noteStream || ''}`.trim()})
            </p>
          </div>
          <button
            type="button"
            onClick={() => signOut(auth)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 text-gray-100 hover:bg-white/20 cursor-pointer"
          >
            Sign out
          </button>
        </div>
      ) : (
        showSignIn && (
          <form
            id="cozy-unlock-panel"
            onSubmit={handleSignIn}
            className="rounded-2xl p-5 sm:p-6 space-y-4"
            style={{
              backgroundColor: '#FDF9EC',
              backgroundImage: 'repeating-linear-gradient(180deg, transparent 0, transparent 27px, rgba(27,59,130,0.08) 27px, rgba(27,59,130,0.08) 28px)',
              border: '1.5px solid #D97706',
              color: '#16243E',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.12em]" style={{ color: '#B8322E' }}>
                  🔑 Enrolled Scholar Unlock · Class 10–12 PCMB
                </span>
                <h2 className="text-xl sm:text-2xl m-0 mt-1" style={{ fontFamily: 'var(--font-pen)', color: '#1B3B82' }}>
                  Sign in with your Vision Success Student / Parent Login ID
                </h2>
                <p className="text-xs text-gray-600 mt-1 m-0">
                  Use the Login ID &amp; password issued on your batch pass (e.g. <code>aditi.10</code>) to unlock all chapters assigned by Surinder Sir.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSignIn(false)}
                className="px-2.5 py-1 rounded-lg text-xs font-bold bg-black/10 text-gray-700 cursor-pointer"
                aria-label="Close sign in box"
              >
                ✕
              </button>
            </div>

            {authErr && (
              <p className="text-xs font-semibold rounded-lg px-3 py-2 m-0" style={{ background: 'rgba(184,50,46,0.12)', color: '#991B1B' }}>
                {authErr}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="Student Login ID (e.g. aditi.10)"
                className="px-3.5 py-2.5 rounded-xl text-sm bg-white border border-amber-900/20 text-[#16243E]"
                autoComplete="username"
              />
              <input
                type="password"
                required
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Password"
                className="px-3.5 py-2.5 rounded-xl text-sm bg-white border border-amber-900/20 text-[#16243E]"
                autoComplete="current-password"
              />
              <button
                type="submit"
                disabled={authBusy}
                className="px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                style={{ background: '#1B3B82', color: '#FDF9EC' }}
              >
                {authBusy ? 'Verifying Pass…' : '🔓 Unlock My Notes'}
              </button>
            </div>
          </form>
        )
      )}

      <HandwrittenReader
        notes={isEnrolledUnlocked ? unlocked.notes : previewNotes}
        lockedCatalog={isEnrolledUnlocked ? [] : catalogIndex}
        pyqPapers={isEnrolledUnlocked ? (unlocked.pyqPapers || []) : previewPyq}
        lockedPyqCatalog={isEnrolledUnlocked ? [] : pyqCatalogIndex}
        initialVaultMode={initialMode}
        previewOnly={!isEnrolledUnlocked}
        studentName={isEnrolledUnlocked ? (unlocked.studentName || 'Scholar') : 'Visitor Peek'}
        kickerText={
          isEnrolledUnlocked
            ? `Enrolled Scholar Copy · ${unlocked.noteClass || 'Full Access'} · Surinder Sir Handwritten Font & 10-Yr Board PYQs`
            : 'Best-Of Peek · Full 50 Chapters + Connected Organic Road-Map + 10-Year Solved Board Papers'
        }
        headingNode={
          isEnrolledUnlocked
            ? <>Your Unlocked <em>Board Vault</em> ({unlocked.notes.length} Notes · {(unlocked.pyqPapers || []).length} PYQs)</>
            : <>Best-Of <em>Handwritten &amp; Organic Peek</em> ({previewNotes.length + previewPyq.length} Free · {catalogIndex.length + pyqCatalogIndex.length} Full Vault)</>
        }
        cozyLockCta={
          !isEnrolledUnlocked ? (
            <button type="button" onClick={openSignInPanel} className="pt-cozy-btn-ink">
              🔑 {showSignIn ? 'Sign In Above ↑' : 'Enrolled? Unlock Full Notes'}
            </button>
          ) : null
        }
        onOpenSignIn={openSignInPanel}
        onLaunchLab={launchLab}
      />

      <ScienceArcade initialLab={labId} />
    </div>
  )
}
