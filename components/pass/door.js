'use client'

import { addDoc, collection, doc, getDocs, onSnapshot, query, updateDoc, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { clock, doorStep, istDay } from '@/lib/pass'

/* ─── the door — an enrolled student's card, scanned in and out ───
   Today's record lives in students/{id}/attendance, the collection the
   student app already reads (lib/pass.js doorStep says what is written).
   Writing is staff-only (firestore.rules); the linked parent and the
   student can read it, which is what the portal and the app show. */

const todayQuery = (sid) => {
  const { start, end } = istDay()
  return query(collection(db, 'students', sid, 'attendance'), where('date', '>=', start), where('date', '<', end))
}
/* the day's record (one a day; if the app also made one, the one with an in-time wins) */
const pick = (snap) => snap.docs.map((d) => ({ docId: d.id, ref: d.ref, ...d.data() })).sort((a, b) => (a.inTime ? 0 : 1) - (b.inTime ? 0 : 1))[0] || null

/* One scan: in, out, or nothing (already out today / scanned twice within a minute). */
export async function scanDoor(sid, opts = {}) {
  const today = pick(await getDocs(todayQuery(sid)))
  const now = new Date()
  let step = doorStep(today, now)
  // Allow manual check-out immediately from Admin desk even within 60s of check-in
  if (opts.forceOut && step.dir === 'again' && today && !today.outTime) {
    step = { dir: 'out', fields: { outTime: doorStep({ inTime: '00:00' }, now).fields.outTime, outAt: now.toISOString(), recordedAt: now, via: 'vision-pass' } }
  }
  let docId = today?.docId || ''
  if (step.fields) {
    if (!today) {
      const added = await addDoc(collection(db, 'students', sid, 'attendance'), step.fields)
      docId = added.id
    } else {
      // a day the app already started: add the time, never wipe the teacher's topic, note or photo
      const { present, inTime, inAt, outTime, outAt, recordedAt, via } = step.fields
      await updateDoc(today.ref, Object.fromEntries(Object.entries({ present, inTime, inAt, outTime, outAt, recordedAt, via }).filter(([, v]) => v !== undefined)))
    }
  }
  const { ref, docId: _id, ...was } = today || {}
  return { dir: step.dir, docId, today: { ...was, ...(step.fields || {}) } }
}

/* Save a teacher's daily checkout comment, topic & mood onto today's attendance record
   AND optionally pin it to students/{sid}.teacherNote for Student/Parent portal parity. */
export async function saveDoorRemark(sid, { docId = '', topic = '', mood = '', note = '', remarkBy = 'Desk', pinTeacherNote = true }) {
  const cleanNote = String(note || '').trim()
  const cleanTopic = String(topic || '').trim()
  const cleanMood = String(mood || '').trim()
  const now = new Date()
  let targetRef = docId ? doc(db, 'students', sid, 'attendance', docId) : null
  if (!targetRef) {
    const today = pick(await getDocs(todayQuery(sid)))
    if (today?.ref) targetRef = today.ref
  }
  if (!targetRef) {
    // Edge case: admin writes a daily note when no attendance doc existed today
    const added = await addDoc(collection(db, 'students', sid, 'attendance'), {
      present: true,
      date: now,
      recordedAt: now,
      topic: cleanTopic,
      mood: cleanMood,
      note: cleanNote,
      remarkBy,
      remarkAt: now.toISOString(),
    })
    docId = added.id
  } else {
    await updateDoc(targetRef, {
      topic: cleanTopic,
      mood: cleanMood,
      note: cleanNote,
      remarkBy,
      remarkAt: now.toISOString(),
      recordedAt: now,
    })
  }
  if (pinTeacherNote && cleanNote) {
    await updateDoc(doc(db, 'students', sid), { teacherNote: cleanNote }).catch(() => {})
  }
  return { docId, topic: cleanTopic, mood: cleanMood, note: cleanNote }
}

/* Mirror safe today door status onto a student's/parent's Vision Pass + notify Phone Wallets. */
export async function syncDoorPasses(studentId, passes, dir, today, bonusNote = '') {
  if (!studentId || !Array.isArray(passes)) return
  const ymd = istDay().ymd
  const inText = today?.inAt ? clock(today.inAt) : (today?.inTime || '')
  const outText = today?.outTime ? (today.outAt ? clock(today.outAt) : today.outTime) : ''
  const label = dir === 'in'
    ? `Checked in at ${inText}`
    : dir === 'out'
      ? `Checked out at ${outText}${bonusNote ? ` · ${bonusNote}` : ''}`
      : bonusNote || ''
  const at = new Date().toISOString()
  const mine = passes.filter((p) => p.studentId === studentId && (p.kind === 'student' || p.kind === 'parent'))
  await Promise.all(mine.map(async (p) => {
    try {
      const doorSummary = { ymd, status: dir === 'in' ? 'IN' : dir === 'out' || outText ? 'OUT' : 'IN', inText, outText, at }
      const log = p.kind === 'parent' && label
        ? [...(p.log || []), { t: `${p.guardianOf || 'Student'}: ${label}`, pts: 0, at }].slice(-12)
        : (p.log || [])
      await updateDoc(doc(db, 'passes', p.code), { doorSummary, updatedAt: at, ...(p.kind === 'parent' ? { log } : {}) })
      fetch(`/api/pass/${p.code}/sync`, { method: 'POST' }).catch(() => {})
    } catch {}
  }))
}

/* Today's record, live: the parent sees "in since 4:02 pm" the second the desk scans. */
export const watchDoor = (sid, cb) => onSnapshot(todayQuery(sid), (s) => cb(pick(s)), () => cb(null))
