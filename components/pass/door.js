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

export const CLASS_SUBJECTS = [
  'Physics',
  'Chemistry',
  'Mathematics',
  'Biology',
  'NDA Maths',
  'GAT & English',
  'Board Revision',
  'Doubt Clinic',
  'Mock Test',
]

export const CLASS_TIME_SLOTS = [
  '07:30–09:00 AM',
  '09:00–10:30 AM',
  '03:30–05:00 PM',
  '05:00–06:30 PM',
  '06:30–08:00 PM',
]

/* One scan: in, out, or nothing (already out today / scanned twice within a minute). */
export async function scanDoor(sid, opts = {}) {
  const today = pick(await getDocs(todayQuery(sid)))
  const now = new Date()
  let step = doorStep(today, now)
  if (opts.inspectOnly) {
    step = { dir: today?.outTime ? 'done' : today?.inTime ? 'again' : 'pending', fields: null }
  } else if (opts.forceIn && (!today || !today.inTime || today.outTime)) {
    const freshIn = doorStep(null, now).fields
    step = {
      dir: 'in',
      fields: today
        ? { ...freshIn, outTime: '', outAt: '' }
        : freshIn,
    }
  } else if (opts.forceOut && today && !today.outTime) {
    // Allow manual check-out immediately from Admin desk even within 60s of check-in
    step = { dir: 'out', fields: { outTime: doorStep({ inTime: '00:00' }, now).fields.outTime, outAt: now.toISOString(), recordedAt: now, via: 'vision-pass' } }
  }
  let docId = today?.docId || ''
  if (step.fields) {
    if (!today) {
      const added = await addDoc(collection(db, 'students', sid, 'attendance'), step.fields)
      docId = added.id
    } else {
      // a day the app already started: add the time, never wipe the teacher's topic, note or ratings
      const { present, inTime, inAt, outTime, outAt, recordedAt, via } = step.fields
      await updateDoc(today.ref, Object.fromEntries(Object.entries({ present, inTime, inAt, outTime, outAt, recordedAt, via }).filter(([, v]) => v !== undefined)))
    }
  }
  const { ref, docId: _id, ...was } = today || {}
  return { dir: step.dir, docId, today: { ...was, ...(step.fields || {}) } }
}

/* Save a teacher's daily checkout comment, 1-10 class performance rating, classes attended & timings
   onto today's attendance record AND optionally pin to students/{sid}. */
export async function saveDoorRemark(sid, {
  docId = '',
  topic = '',
  mood = '',
  note = '',
  rating = null,
  classesTaken = [],
  remarkBy = 'Surinder Sir',
  pinTeacherNote = true,
}) {
  const cleanNote = String(note || '').trim()
  const cleanMood = String(mood || '').trim()
  const cleanClasses = (Array.isArray(classesTaken) ? classesTaken : [])
    .slice(0, 6)
    .map((c) => ({
      subject: String(c?.subject || '').trim().slice(0, 60),
      time: String(c?.time || '').trim().slice(0, 40),
    }))
    .filter((c) => c.subject)
  const cleanRating = (rating !== undefined && rating !== null && rating !== '' && Number.isFinite(Number(rating)))
    ? Math.max(1, Math.min(10, Math.round(Number(rating))))
    : null
  const cleanTopic = String(topic || '').trim()
    || cleanClasses.map((c) => (c.time ? `${c.subject} (${c.time})` : c.subject)).join(' · ')

  const now = new Date()
  let targetRef = docId ? doc(db, 'students', sid, 'attendance', docId) : null
  if (!targetRef) {
    const today = pick(await getDocs(todayQuery(sid)))
    if (today?.ref) {
      targetRef = today.ref
      docId = today.docId
    }
  }
  const payload = {
    topic: cleanTopic,
    mood: cleanMood,
    note: cleanNote,
    rating: cleanRating,
    classesTaken: cleanClasses,
    remarkBy,
    remarkAt: now.toISOString(),
    recordedAt: now,
  }
  if (!targetRef) {
    // Edge case: admin writes a daily note when no attendance doc existed today
    const added = await addDoc(collection(db, 'students', sid, 'attendance'), {
      present: true,
      date: now,
      ...payload,
    })
    docId = added.id
  } else {
    await updateDoc(targetRef, payload)
  }
  if (pinTeacherNote && (cleanNote || cleanRating != null || cleanClasses.length)) {
    const patch = {
      ...(cleanNote ? { teacherNote: cleanNote } : {}),
      ...(cleanRating != null ? { lastClassRating: cleanRating } : {}),
      ...(cleanClasses.length ? { lastClassesTaken: cleanClasses } : {}),
      progressUpdatedAt: now.toISOString(),
    }
    if (Object.keys(patch).length) await updateDoc(doc(db, 'students', sid), patch).catch(() => {})
  }
  return { docId, topic: cleanTopic, mood: cleanMood, note: cleanNote, rating: cleanRating, classesTaken: cleanClasses }
}

/* Mirror safe today door status onto a student's/parent's Vision Pass + notify Phone Wallets. */
export async function syncDoorPasses(studentId, passes, dir, today, bonusNote = '') {
  if (!studentId || !Array.isArray(passes)) return
  const ymd = istDay().ymd
  const inText = today?.inAt ? clock(today.inAt) : (today?.inTime || '')
  const outText = today?.outTime ? (today.outAt ? clock(today.outAt) : today.outTime) : ''
  const scoreBit = today?.rating ? ` · ${today.rating}/10` : ''
  const label = dir === 'in'
    ? `Checked in at ${inText}`
    : dir === 'out'
      ? `Checked out at ${outText}${scoreBit}${bonusNote ? ` · ${bonusNote}` : ''}`
      : `${bonusNote || (today?.rating ? `Rated ${today.rating}/10 today` : '')}`
  const at = new Date().toISOString()
  const mine = passes.filter((p) => p.studentId === studentId && (p.kind === 'student' || p.kind === 'parent'))
  await Promise.all(mine.map(async (p) => {
    try {
      const doorSummary = {
        ymd,
        status: dir === 'in' ? 'IN' : dir === 'out' || outText ? 'OUT' : today?.inTime ? 'IN' : 'OUT',
        inText,
        outText,
        rating: today?.rating ?? null,
        classesTaken: Array.isArray(today?.classesTaken) ? today.classesTaken : [],
        at,
      }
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
