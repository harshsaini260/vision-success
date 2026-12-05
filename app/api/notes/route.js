import { NextResponse } from 'next/server'
import { getDocRest, listDocsRest } from '@/lib/firestoreRest'
import { MASTER_NOTES, MASTER_PYQ, resolveStudentNotes, resolveStudentPyq } from '@/lib/handwrittenNotes'

/* ─── SERVER-VERIFIED HANDWRITTEN NOTES ENDPOINT ───
   Never ships the 48 complete full-marks notebooks into anonymous browser JS.
   Validates the caller's Firebase Auth ID Token with Google Identity Toolkit
   and checks Firestore roles under the caller's own Firestore rules token:
   - Enrolled Student / Linked Parent -> receives ONLY their allowed Class/PCMB chapters
   - Admin (harshsaini0502@gmail.com or role === 'admin') -> receives all chapters */

export const runtime = 'nodejs'

const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyDs5Mtwm_kYW4_Yq-pWpDndvMZDaHBRF2o'
const OWNER_EMAIL = 'harshsaini0502@gmail.com'

async function verifyIdToken(idToken) {
  if (!idToken || typeof idToken !== 'string' || idToken.length > 4096) return null
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
    cache: 'no-store',
  })
  if (!r.ok) return null
  const j = await r.json()
  const u = j.users?.[0]
  return u?.localId ? { uid: u.localId, email: String(u.email || '').toLowerCase() } : null
}

export async function GET(req) {
  try {
    const authHeader = req.headers.get('authorization') || ''
    const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : ''
    if (!idToken) {
      return NextResponse.json({ error: 'login-required' }, { status: 401, headers: { 'Cache-Control': 'no-store' } })
    }

    const identity = await verifyIdToken(idToken)
    if (!identity) {
      return NextResponse.json({ error: 'invalid-token' }, { status: 401, headers: { 'Cache-Control': 'no-store' } })
    }

    const userDoc = await getDocRest(`users/${identity.uid}`, idToken).catch(() => null)
    const isAdmin = identity.email === OWNER_EMAIL || userDoc?.role === 'admin'

    if (!isAdmin && !userDoc?.studentId) {
      return NextResponse.json({ error: 'not-enrolled' }, { status: 403, headers: { 'Cache-Control': 'no-store' } })
    }

    const customNotes = await listDocsRest('notes', idToken).catch(() => [])
    const combined = [...MASTER_NOTES, ...customNotes]

    if (isAdmin) {
      return NextResponse.json(
        { role: 'admin', totalCount: combined.length, notes: combined, pyqPapers: MASTER_PYQ },
        { status: 200, headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const [studentDoc, noteConfig] = await Promise.all([
      getDocRest(`students/${userDoc.studentId}`, idToken),
      getDocRest('config/handwrittenNotes', idToken).catch(() => ({})),
    ])

    if (!studentDoc) {
      return NextResponse.json({ error: 'student-not-found' }, { status: 403, headers: { 'Cache-Control': 'no-store' } })
    }

    const unlocked = resolveStudentNotes(combined, studentDoc, noteConfig || {})
    const unlockedPyq = resolveStudentPyq(MASTER_PYQ, studentDoc)
    return NextResponse.json(
      {
        role: userDoc.role || 'student',
        studentName: studentDoc.name || 'Student',
        noteClass: studentDoc.noteClass || 'Auto Batch',
        noteStream: studentDoc.noteStream || 'PCMB',
        totalCount: MASTER_NOTES.length + customNotes.length,
        notes: unlocked,
        pyqPapers: unlockedPyq,
      },
      { status: 200, headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err) {
    console.error('GET /api/notes error:', err)
    return NextResponse.json({ error: 'server-error' }, { status: 500, headers: { 'Cache-Control': 'no-store' } })
  }
}
