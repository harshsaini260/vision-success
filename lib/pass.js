/* ─── THE VISION PASS (28 November 2026) ───
   Every free demo class booked at /appointment hands the student a pass of
   their own: a code, a QR, and the perk the booking promised (a free demo
   class and free counselling). Enrolled students get a member pass from
   the admin panel instead, which carries Vision Points, a tier, a streak
   and an estimated board score. The pass lives at /pass/<code>, in Apple
   Wallet and in Google Wallet (lib/wallet.js, once the wallet accounts are
   switched on), and the desk stamps it by scanning the QR with any phone
   signed in to /admin.

   Near the door the phone's own wallet shows the pass with one of the
   lines below. The phone decides that by itself: nobody, not the institute
   and not this site, learns where anyone is.

   Stored in passes/{code}. The code is the key: anyone holding it can read
   that one pass (first name only, never a phone number), nobody can list
   them, and only staff can change one (firestore.rules). This file needs
   no server: it is shared by the pass page, the booking page, the admin
   panel and lib/wallet.js. */

import { SITE } from './site.js'

export const PASS_PATH = '/pass'
export const PASS_CODE = /^[A-HJ-NP-Z2-9]{8}$/
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'   // 32 letters, no 0/O or 1/I, so a code read aloud is a code typed right

/* 8 of 32 letters: 2^40 codes, so guessing one is hopeless. 256 % 32 == 0, so no letter is likelier than another. */
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => ALPHA[b & 31]).join('')
export const fmtCode = (c = '') => `${c.slice(0, 4)} ${c.slice(4)}`
export const passUrl = (code) => `${SITE.url}${PASS_PATH}/${code}`

/* The door: the institute's own Google Maps pin, read on 28 November 2026. */
export const DOOR = { lat: 31.4678283, lng: 76.2609163 }
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${DOOR.lat},${DOOR.lng}`

/* What a booked session is good for: exactly what /appointment promises, nothing more. */
export const GUEST_PERK = 'Free demo class + free counselling'
export const GUEST_PERKS = [
  ['Free demo class', 'Sit in on a real class for the course you picked. No fee, no obligation.'],
  ['Free counselling', 'Talk through your goal, your marks and your plan with the institute.'],
]

/* Member tiers. Labels only: a tier is a status, not a promise of anything. */
export const TIERS = [
  { name: 'Aspirant', at: 0 },
  { name: 'Ranker', at: 300 },
  { name: 'Topper', at: 800 },
  { name: 'Legend', at: 1500 },
]
export function tierOf(points = 0) {
  let i = 0
  while (i + 1 < TIERS.length && points >= TIERS[i + 1].at) i++
  const tier = TIERS[i], next = TIERS[i + 1] || null
  return { tier, next, index: i, toNext: next ? next.at - points : 0, progress: next ? (points - tier.at) / (next.at - tier.at) : 1 }
}

/* How points are earned at the desk. */
export const EARN = [
  { k: 'show', label: 'Showed up', pts: 10 },
  { k: 'hw', label: 'Homework done', pts: 20 },
  { k: 'pyq', label: 'Board PYQ solved', pts: 25 },
  { k: 'mock', label: 'Mock test written', pts: 50 },
  { k: 'top', label: 'Top of the batch', pts: 100 },
]
export const WELCOME = { t: 'Welcome to Vision Pass', pts: 50 }

/* What the wallet says within 50 m of the door. Picked by the code, so the same pass keeps the same voice. */
const GUEST_NUDGES = [
  'Vision Success is fifty steps away. Your free demo class is ready when you are.',
  'You are near the Old Bus Stand. Show this pass at the desk: the demo class is on us.',
  'Almost there. The chalk is ready, the board is clean, your pass is valid.',
  'Fifty metres to your free demo class. Walk in like you already scored a 95.',
]
const CRASH_NUDGES = [
  'Your seat in the Board Crash Course is fifty steps away. One month, starting now.',
  'Board Crash Course: the desk is right ahead. Bring a pen, leave the panic outside.',
  'Almost there. Three mock tests, checked on the board pattern, start through that door.',
]
/* Daily remark mood tags — one-tap checkout descriptors shared by DoorScanner and Portal. */
export const REMARK_MOODS = [
  { id: 'focused',   label: 'Focused & sharp',    emoji: '🌟' },
  { id: 'doubts',    label: 'Doubts cleared',     emoji: '💡' },
  { id: 'practice',  label: 'Extra problems',     emoji: '🔥' },
  { id: 'mock',      label: 'Mock test written',  emoji: '📝' },
  { id: 'revision',  label: 'Needs revision',     emoji: '⚡' },
]

export const moodMeta = (idOrLabel = '') =>
  REMARK_MOODS.find((m) => m.id === idOrLabel || m.label.toLowerCase() === String(idOrLabel).toLowerCase()) || null

export function nudgeOf(p) {
  let n = 0
  for (const ch of p.code || '') n += ch.charCodeAt(0)
  if (p.kind === 'parent') {
    const child = p.guardianOf || 'Your child'
    return `${child}'s Vision Success live pass — open for timings, remarks & mock scores.`
  }
  if (p.kind === 'crash') return CRASH_NUDGES[n % CRASH_NUDGES.length]
  if (p.kind !== 'student') return GUEST_NUDGES[n % GUEST_NUDGES.length]
  const lines = [
    'Class is fifty metres away. Tap in at the desk for +10 Vision Points.',
    'Surinder Sir knows you are nearby. Bunking is officially too late now.',
    `${p.points || 0} Vision Points and counting. The desk is right ahead.`,
  ]
  if ((p.streak || 0) > 1) lines.push(`Your ${p.streak}-day streak walked you here. Do not let it down now.`)
  return lines[n % lines.length]
}

/* ── the documents ── */
const clip = (s, n) => String(s || '').trim().slice(0, n)
const cap = (w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : '')
export const firstName = (name) => clip(cap(String(name || '').trim().split(/\s+/)[0]) || 'Friend', 24)
/* "aarav sharma" → "Aarav S." : enough for the desk to know whose card it is, not a full name on a public link. */
export const shortName = (name) => {
  const w = String(name || '').trim().split(/\s+/).filter(Boolean)
  return clip(w.length > 1 ? `${cap(w[0])} ${w[w.length - 1][0].toUpperCase()}.` : cap(w[0]) || 'Student', 24)
}
export function whenLabel(date, time) {
  const d = date ? new Date(`${date}T12:00:00+05:30`) : null
  const day = d && !isNaN(d) ? d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }) : ''
  return [day, time].filter(Boolean).join(' · ')
}
const pct = (v) => (Number.isFinite(Number(v)) && v !== '' && v != null ? Math.max(0, Math.min(100, Math.round(Number(v)))) : 0)

/* A booked session's pass. Exactly these fields: the rules refuse anything else from the public. */
export function guestPass(code, booking) {
  const now = new Date().toISOString()
  return {
    code, kind: 'guest',
    first: firstName(booking.fullName),
    course: clip(booking.course, 80),
    when: clip(whenLabel(booking.preferredDate, booking.preferredTime), 80),
    createdAtISO: now, updatedAt: now, redeemedAt: '', visits: 0, points: 0,
  }
}

/* A Board Crash Course seat, reserved on /crash-course. The same public fields as a guest pass (firestore.rules):
   `course` carries the class and subjects, `when` the start. Paid and joined at the desk, which stamps it. */
export function crashPass(code, booking) {
  const now = new Date().toISOString()
  return {
    code, kind: 'crash',
    first: firstName(booking.fullName),
    course: clip(`${booking.klass} · ${booking.subjects.join(', ')}`, 80),
    when: clip(`Starts ${booking.startLabel}`, 80),
    createdAtISO: now, updatedAt: now, redeemedAt: '', visits: 0, points: 0,
  }
}
/* What a crash ticket says it is: the subjects and their total, as /crash-course priced them. */
export const crashSubjects = (p) => String(p.course || '').split(' · ')[1]?.split(', ').filter(Boolean) || []

/* An enrolled student's member pass, issued by staff from a students/{id} record. */
export function studentPass(code, s, parentCode = '') {
  const now = new Date().toISOString()
  return {
    code, kind: 'student',
    first: shortName(s.name),
    studentId: s.id,
    ...(parentCode ? { parentCode } : {}),
    batch: clip(s.batch || s.classGroup, 60),
    board: clip(s.board, 20),
    points: WELCOME.pts,
    streak: Number(s.streak) || 0,
    est: pct(s.lastExamPercent),
    target: 0,
    log: [{ ...WELCOME, at: now }],
    createdAtISO: now, updatedAt: now, redeemedAt: '', visits: 0,
  }
}

/* A guardian's companion Vision Pass — mirrors the student's points, tier,
   estimated score and today's door check-in/out timings to Apple/Google Wallet
   without exposing phone numbers or full private notes publicly. */
export function parentPass(code, s, studentCode = '', studentPassDoc = null) {
  const now = new Date().toISOString()
  const child = shortName(s.name)
  return {
    code, kind: 'parent',
    first: clip(s.fatherName ? `${firstName(s.fatherName)} (Parent)` : `Parent of ${child}`, 24),
    guardianOf: child,
    studentId: s.id,
    ...(studentCode ? { studentCode } : {}),
    batch: clip(s.batch || s.classGroup, 60),
    board: clip(s.board, 20),
    points: studentPassDoc?.points ?? WELCOME.pts,
    streak: studentPassDoc?.streak ?? (Number(s.streak) || 0),
    est: studentPassDoc?.est ?? pct(s.lastExamPercent),
    target: studentPassDoc?.target ?? 0,
    doorSummary: null,
    log: [{ t: `Parent pass linked for ${child}`, pts: 0, at: now }],
    createdAtISO: now, updatedAt: now, redeemedAt: '', visits: studentPassDoc?.visits || 0,
  }
}

/* One desk action → the fields to write. The log keeps the last 12 lines. */
export function earn(p, item) {
  const at = new Date().toISOString()
  return {
    points: (p.points || 0) + item.pts,
    visits: (p.visits || 0) + (item.k === 'show' ? 1 : 0),
    log: [...(p.log || []), { t: item.label, pts: item.pts, at }].slice(-12),
    updatedAt: at,
  }
}
export const redeem = (p) => {
  const at = new Date().toISOString()
  const t = p.kind === 'crash' ? 'Joined the Board Crash Course' : 'Redeemed: ' + GUEST_PERK
  return { redeemedAt: at, visits: (p.visits || 0) + 1, log: [...(p.log || []), { t, pts: 0, at }].slice(-12), updatedAt: at }
}

/* ── the door: an enrolled student's card scanned in, then out ──
   Written where the student app already keeps attendance (students/{id}/attendance, one doc a day: present, inTime,
   outTime as "HH:MM", date, recordedAt), so the app and the web portal both show it. The exact moments ride along as
   inAt/outAt. Times never go on the public pass. India time, always. */
const IST = 'Asia/Kolkata'
export const hhmm = (d = new Date()) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: IST })
export const clock = (d) => new Date(d).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: IST })
export function istDay(d = new Date()) {
  const ymd = d.toLocaleDateString('en-CA', { timeZone: IST })          // YYYY-MM-DD in India
  const start = new Date(`${ymd}T00:00:00+05:30`)
  return { ymd, start, end: new Date(start.getTime() + 86400000) }
}
/* Given today's attendance doc (or none), what this scan writes: in if nobody is in, out if they are, nothing twice within a minute. */
export function doorStep(today, now = new Date()) {
  if (!today || !today.inTime) return { dir: 'in', fields: { present: true, inTime: hhmm(now), inAt: now.toISOString(), outTime: '', date: now, recordedAt: now, note: '', topic: '', mood: '', photoUrl: '', via: 'vision-pass' } }
  if (today.outTime) return { dir: 'done', fields: null }
  if (today.inAt && now - new Date(today.inAt) < 60000) return { dir: 'again', fields: null }
  return { dir: 'out', fields: { outTime: hhmm(now), outAt: now.toISOString(), recordedAt: now, via: 'vision-pass' } }
}

/* Format class duration cleanly, e.g. "1h 42m". */
export function doorDuration(inAt, outAt, inTime, outTime) {
  let mins = 0
  if (inAt && outAt) {
    mins = Math.round((new Date(outAt) - new Date(inAt)) / 60000)
  } else if (inTime && outTime) {
    const [ih, im] = String(inTime).split(':').map(Number)
    const [oh, om] = String(outTime).split(':').map(Number)
    if (Number.isFinite(ih) && Number.isFinite(oh)) mins = (oh * 60 + om) - (ih * 60 + im)
  }
  if (!Number.isFinite(mins) || mins <= 0) return ''
  const h = Math.floor(mins / 60), m = mins % 60
  return h > 0 ? (m > 0 ? `${h}h ${m}m` : `${h}h`) : `${m}m`
}

/* "+50 · Mock test written": what the wallet notification says about the latest line. */
export const latestNote = (p) => {
  const l = (p.log || [])[(p.log || []).length - 1]
  return l ? { id: l.at, text: l.pts ? `+${l.pts} Vision Points · ${l.t}` : l.t } : null
}
