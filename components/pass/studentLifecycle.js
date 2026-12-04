'use client'

import { getApp, getApps, initializeApp } from 'firebase/app'
import { createUserWithEmailAndPassword, getAuth, inMemoryPersistence, sendPasswordResetEmail, setPersistence, signOut } from 'firebase/auth'
import { collection, deleteDoc, doc, getDocs, query, serverTimestamp, setDoc, updateDoc, where, writeBatch } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'

export const PORTAL_DOMAIN = 'portal.visionsuccessuna.com'

export function normalizeLoginIdentifier(raw = '') {
  const s = String(raw || '').trim().toLowerCase()
  if (!s) return ''
  if (s.includes('@')) return s
  const slug = s.replace(/[^a-z0-9._-]/g, '')
  return slug ? `${slug}@${PORTAL_DOMAIN}` : ''
}

export function suggestLoginId(student = {}, role = 'student') {
  const first = String(student.name || 'student').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10) || 'student'
  const roll = String(student.rollNo || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5)
  const suf = roll || String(student.id || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(-4) || '01'
  return role === 'parent' ? `${first}.parent.${suf}` : `${first}.${suf}`
}

export function generateReadablePassword(prefix = 'VS') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const arr = Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => chars[b % chars.length]).join('')
  return `${prefix}-${arr}`
}

/* Uses an isolated in-memory Firebase app instance so issuing student/parent
   accounts NEVER interrupts or logs out the signed-in admin session. */
export async function issuePortalCredential({ student, role, loginInput, password }) {
  const email = normalizeLoginIdentifier(loginInput)
  if (!email || !email.includes('@')) throw new Error('Enter a valid Login ID or email address')
  if (!password || password.length < 6) throw new Error('Password must be at least 6 characters')

  const workerName = 'vs-provision-worker'
  const workerApp = getApps().find((a) => a.name === workerName) || initializeApp(getApp().options, workerName)
  const workerAuth = getAuth(workerApp)
  await setPersistence(workerAuth, inMemoryPersistence)

  let uid = ''
  try {
    const cred = await createUserWithEmailAndPassword(workerAuth, email, password)
    uid = cred.user.uid
  } finally {
    await signOut(workerAuth).catch(() => {})
  }

  const shortId = email.endsWith(`@${PORTAL_DOMAIN}`) ? email.split('@')[0] : email
  const accountSummary = { uid, id: shortId, email, createdAt: new Date().toISOString() }

  await setDoc(doc(db, 'users', uid), {
    uid,
    email,
    loginId: shortId,
    role,
    studentId: student.id,
    name: role === 'parent' ? (student.fatherName || `Parent of ${student.name}`) : student.name,
    createdAt: serverTimestamp(),
    createdBy: 'admin',
  })

  await updateDoc(doc(db, 'students', student.id), {
    [role === 'parent' ? 'parentAccount' : 'studentAccount']: accountSummary,
  })

  return { ...accountSummary, password, role }
}

export async function revokePortalCredential({ studentId, role, uid }) {
  if (uid) await deleteDoc(doc(db, 'users', uid)).catch(() => {})
  if (studentId) {
    await updateDoc(doc(db, 'students', studentId), {
      [role === 'parent' ? 'parentAccount' : 'studentAccount']: null,
    }).catch(() => {})
  }
}

export async function sendCredentialReset(email) {
  const target = normalizeLoginIdentifier(email)
  if (!target) throw new Error('Missing email address')
  await sendPasswordResetEmail(auth, target)
}

async function deleteDocsBatched(refs = []) {
  for (let i = 0; i < refs.length; i += 400) {
    const batch = writeBatch(db)
    refs.slice(i, i + 400).forEach((r) => batch.delete(r))
    await batch.commit()
  }
  return refs.length
}

/* Completely removes a student and every linked record across Firestore:
   all 7 subcollections, Student & Parent passes + push tokens, Student & Parent
   user role mappings, doubts, leaderboard, presence, and the student document. */
export async function deleteStudentCompletely(student) {
  const sid = student?.id
  if (!sid) throw new Error('Missing student ID')

  const subNames = ['attendance', 'trials', 'logs', 'payments', 'completions', 'absences', 'creations']
  const subSnaps = await Promise.all(subNames.map((sub) => getDocs(collection(db, 'students', sid, sub)).catch(() => null)))
  const subRefs = subSnaps.flatMap((snap) => (snap ? snap.docs.map((d) => d.ref) : []))
  const removedSubdocs = await deleteDocsBatched(subRefs)

  const [usersSnap, passesSnap, doubtsSnap] = await Promise.all([
    getDocs(query(collection(db, 'users'), where('studentId', '==', sid))).catch(() => null),
    getDocs(query(collection(db, 'passes'), where('studentId', '==', sid))).catch(() => null),
    getDocs(query(collection(db, 'doubts'), where('studentId', '==', sid))).catch(() => null),
  ])

  const userRefs = usersSnap ? usersSnap.docs.map((d) => d.ref) : []
  if (student.studentAccount?.uid && !userRefs.some((r) => r.id === student.studentAccount.uid)) {
    userRefs.push(doc(db, 'users', student.studentAccount.uid))
  }
  if (student.parentAccount?.uid && !userRefs.some((r) => r.id === student.parentAccount.uid)) {
    userRefs.push(doc(db, 'users', student.parentAccount.uid))
  }
  const removedUsers = await deleteDocsBatched(userRefs)

  const passCodes = new Set(passesSnap ? passesSnap.docs.map((d) => d.id) : [])
  if (student.passCode) passCodes.add(student.passCode)
  if (student.parentPassCode) passCodes.add(student.parentPassCode)
  const passRefs = Array.from(passCodes).map((c) => doc(db, 'passes', c))
  const pushRefs = Array.from(passCodes).map((c) => doc(db, 'passPush', c))
  const removedPasses = await deleteDocsBatched(passRefs)
  await deleteDocsBatched(pushRefs).catch(() => {})

  if (doubtsSnap?.docs?.length) {
    await deleteDocsBatched(doubtsSnap.docs.map((d) => d.ref)).catch(() => {})
  }
  await Promise.all([
    deleteDoc(doc(db, 'leaderboard', sid)).catch(() => {}),
    deleteDoc(doc(db, 'presence', sid)).catch(() => {}),
    deleteDoc(doc(db, 'students', sid)),
  ])

  return { removedSubdocs, removedUsers, removedPasses, deletedCodes: Array.from(passCodes) }
}
