'use client'

import { addDoc, collection, getDocs, onSnapshot, query, updateDoc, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { doorStep, istDay } from '@/lib/pass'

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
const pick = (snap) => snap.docs.map((d) => ({ ref: d.ref, ...d.data() })).sort((a, b) => (a.inTime ? 0 : 1) - (b.inTime ? 0 : 1))[0] || null

/* One scan: in, out, or nothing (already out today / scanned twice within a minute). */
export async function scanDoor(sid) {
  const today = pick(await getDocs(todayQuery(sid)))
  const step = doorStep(today)
  if (step.fields) {
    if (!today) await addDoc(collection(db, 'students', sid, 'attendance'), step.fields)
    else {
      // a day the app already started: add the time, never wipe the teacher's topic, note or photo
      const { present, inTime, inAt, outTime, outAt, recordedAt } = step.fields
      await updateDoc(today.ref, Object.fromEntries(Object.entries({ present, inTime, inAt, outTime, outAt, recordedAt }).filter(([, v]) => v !== undefined)))
    }
  }
  const { ref, ...was } = today || {}
  return { dir: step.dir, today: { ...was, ...(step.fields || {}) } }
}

/* Today's record, live: the parent sees "in since 4:02 pm" the second the desk scans. */
export const watchDoor = (sid, cb) => onSnapshot(todayQuery(sid), (s) => cb(pick(s)), () => cb(null))
