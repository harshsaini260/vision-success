'use client'

import { addDoc, collection, doc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { EARN, clock, doorDuration, earn, passUrl } from '@/lib/pass'
import { SITE } from '@/lib/site'

const PORTAL_URL = `${SITE?.url || 'https://visionsuccessuna.com'}/portal`

export function phoneOf(raw) {
  const d = String(raw || '').replace(/\D/g, '')
  if (d.length === 10) return `91${d}`
  if (d.length === 12 && d.startsWith('91')) return d
  return d.length >= 10 ? d : ''
}

export function waHref(rawPhone, text) {
  const n = phoneOf(rawPhone)
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`
}

export function sendStudentPassHref(s, p) {
  const first = String(s.name || '').split(' ')[0] || 'Student'
  const text = `Namaste ${first}! Your Vision Pass from Vision Success is ready 🎟️\n${passUrl(p.code)}\n\nOpen it to save to Google Wallet / Apple Wallet and show your QR at the door to earn Vision Points!`
  return waHref(s.phone, text)
}

export function sendParentPassHref(s, parentP) {
  const parentName = s.fatherName ? `${String(s.fatherName).split(' ')[0]} ji` : 'Parent'
  const text = `Namaste ${parentName}! Here is ${s.name}'s live Guardian Vision Pass & Parent Portal access from Vision Success, Una:\n\n• Live Wallet Pass: ${passUrl(parentP.code)}\n• Full Timings, Teacher Remarks & Mock Results: ${PORTAL_URL}\n\nOpen the Wallet Pass link on your phone to add your child's live attendance & progress card to Google/Apple Wallet.`
  return waHref(s.fatherPhone || s.parentPhone || s.phone, text)
}

export function dailyReportWaHref(s, today = {}, extra = {}) {
  const parentName = s.fatherName ? `${String(s.fatherName).split(' ')[0]} ji` : 'Parent'
  const inText = today.inAt ? clock(today.inAt) : (today.inTime || '—')
  const outText = today.outTime ? (today.outAt ? clock(today.outAt) : today.outTime) : ''
  const dur = outText ? doorDuration(today.inAt, today.outAt, today.inTime, today.outTime) : ''
  const topic = extra.topic ?? today.topic ?? ''
  const mood = extra.mood ?? today.mood ?? ''
  const note = extra.note ?? today.note ?? ''
  const rating = extra.rating ?? today.rating ?? null
  const classesTaken = Array.isArray(extra.classesTaken) && extra.classesTaken.length
    ? extra.classesTaken
    : (Array.isArray(today.classesTaken) ? today.classesTaken : [])
  const classesLine = classesTaken.length
    ? classesTaken.map((c) => (c.time ? `${c.subject} (${c.time})` : c.subject)).join(', ')
    : ''

  const lines = [
    `Namaste ${parentName}! Today's update for *${s.name}*${s.batch ? ` (${s.batch})` : ''}:`,
    `• Gate In: ${inText}`,
    outText ? `• Gate Out: ${outText}${dur ? ` (${dur})` : ''}` : `• Status: Currently at institute`,
    rating ? `• Daily Class Performance: *${rating}/10*` : '',
    classesLine ? `• Classes Attended: ${classesLine}` : (topic ? `• Topic: ${topic}` : ''),
    mood ? `• Observation: ${mood}` : '',
    note ? `• Surinder Sir Remark: "${note}"` : '',
    '',
    `Live timings, performance & handwritten notes: ${PORTAL_URL}`,
  ].filter(Boolean)

  return waHref(s.fatherPhone || s.parentPhone || s.phone, lines.join('\n'))
}

/* Award points (or log a desk item) to BOTH a student's pass and their linked guardian pass,
   and push live updates to Google / Apple Wallet. Returns array of updated pass documents. */
export async function awardStudentPoints(studentId, passes, item) {
  if (!studentId || !item) return []
  const targets = (passes || []).filter((p) => p.studentId === studentId && (p.kind === 'student' || p.kind === 'parent'))
  const updated = []
  await Promise.all(targets.map(async (p) => {
    const nextItem = p.kind === 'parent'
      ? { ...item, label: `${p.guardianOf || 'Student'}: ${item.label}` }
      : item
    const fields = earn(p, nextItem)
    await updateDoc(doc(db, 'passes', p.code), fields)
    fetch(`/api/pass/${p.code}/sync`, { method: 'POST' }).catch(() => {})
    updated.push({ ...p, ...fields })
  }))
  return updated
}

/* Record a mock test score in students/{sid}/trials + sync lastExamPercent + passes + wallets. */
export async function recordMockResult(student, passes, { title, subject, score, maxScore, rank, remarks, awardPoints = true }) {
  const numScore = Number(score)
  const numMax = Math.max(1, Number(maxScore) || 100)
  const percent = Math.max(0, Math.min(100, Math.round((numScore / numMax) * 100)))
  const now = new Date()
  const trialDoc = {
    title: String(title || 'Mock Test').trim(),
    subject: String(subject || '').trim(),
    score: numScore,
    maxScore: numMax,
    percent,
    ...(rank ? { rank: String(rank).trim() } : {}),
    ...(remarks ? { remarks: String(remarks).trim() } : {}),
    date: now,
    takenAt: now.toISOString(),
    via: 'admin-desk',
  }
  const ref = await addDoc(collection(db, 'students', student.id, 'trials'), trialDoc)
  await updateDoc(doc(db, 'students', student.id), {
    lastExamPercent: percent,
    progressUpdatedAt: now.toISOString(),
  })

  const mockItem = EARN.find((x) => x.k === 'mock') || { k: 'mock', label: 'Mock test written', pts: 50 }
  const targets = (passes || []).filter((p) => p.studentId === student.id && (p.kind === 'student' || p.kind === 'parent'))
  const updatedPasses = []
  const at = now.toISOString()

  await Promise.all(targets.map(async (p) => {
    const base = awardPoints
      ? earn(p, { ...mockItem, label: `${trialDoc.title} (${percent}%)` })
      : {
          log: [...(p.log || []), { t: `${trialDoc.title}: ${percent}%`, pts: 0, at }].slice(-12),
          updatedAt: at,
        }
    const fields = { ...base, est: percent }
    await updateDoc(doc(db, 'passes', p.code), fields)
    fetch(`/api/pass/${p.code}/sync`, { method: 'POST' }).catch(() => {})
    updatedPasses.push({ ...p, ...fields })
  }))

  return { trial: { id: ref.id, ...trialDoc }, percent, updatedPasses }
}
