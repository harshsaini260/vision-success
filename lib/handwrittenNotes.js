/* ─── HARSH SAINI · COMPLETE CLASS 10–12 PCMB HANDWRITTEN STUDY ENGINE ───
   48 comprehensive full-marks chapters across Class 10, Class 11, and Class 12
   covering all 4 subjects: Physics, Chemistry, Maths & Biology.
   Admin selects each student's Class (10 / 11 / 12) + Stream (PCMB / PCM / PCB)
   in 1 click, with optional per-chapter toggles. */

import { CLASS_10_NOTES } from '@/lib/notes/class10Notes'
import { CLASS_11_NOTES } from '@/lib/notes/class11Notes'
import { CLASS_12_NOTES } from '@/lib/notes/class12Notes'
import { CLASS_10_PYQS } from '@/lib/notes/pyqClass10'
import { CLASS_12_PYQS } from '@/lib/notes/pyqClass12'

export const MASTER_NOTES = [
  ...CLASS_10_NOTES,
  ...CLASS_11_NOTES,
  ...CLASS_12_NOTES,
]

export const MASTER_PYQ = [
  ...CLASS_10_PYQS,
  ...CLASS_12_PYQS,
]

export const NOTE_CLASSES = ['Class 10', 'Class 11', 'Class 12']
export const NOTE_SUBJECTS = ['Physics', 'Chemistry', 'Maths', 'Biology']
export const NOTE_STREAMS = ['PCMB', 'PCM', 'PCB']

export function streamAllowsSubject(stream = 'PCMB', subject = '') {
  const s = String(stream || 'PCMB').toUpperCase()
  if (s === 'PCM') return subject !== 'Biology'
  if (s === 'PCB') return subject !== 'Maths'
  return true
}

export function noteEnhancementOf(note) {
  if (!note) return null
  if (note.analogy || note.quiz || note.labId) {
    return {
      analogy: note.analogy || '',
      labId: note.labId || '',
      quiz: note.quiz || null,
    }
  }
  return null
}

/* Compute exact handwritten notebooks unlocked for one student:
   1. Per-chapter manual override (`student.noteMatrix[id]`) always wins if explicitly true/false.
   2. Explicit Class + PCMB selector (`student.noteClass` + `student.noteStream`) — 1-tap admin mode!
   3. Custom checkbox-only mode (`student.noteAccessMode === 'custom'`) — shows ONLY ticked notes.
   4. Smart batch fallback when neither noteClass nor custom is configured yet. */
export function resolveStudentNotes(allNotes, student = {}, globalConfig = {}) {
  const matrix = student?.noteMatrix || {}
  const rules = globalConfig?.rules || {}
  const explicitClass = student?.noteClass || ''
  const explicitStream = student?.noteStream || 'PCMB'
  const customOnly = student?.noteAccessMode === 'custom' && !explicitClass
  const batchText = `${student?.batch || ''} ${student?.classGroup || ''} ${student?.course || ''}`.toLowerCase()

  return (allNotes || []).filter((n) => {
    if (Object.prototype.hasOwnProperty.call(matrix, n.id)) {
      return !!matrix[n.id]
    }
    if (customOnly) return false

    const r = rules[n.id] || n.visibility || {}
    if (r.mode === 'hidden') return false
    if (r.mode === 'selected') {
      return Array.isArray(r.studentIds) && r.studentIds.includes(student.id)
    }

    // 1-tap Class & PCMB Stream Assignment wins over free-text batch guesses!
    if (explicitClass) {
      const classOk = explicitClass === 'All' || n.klass === explicitClass
      const streamOk = streamAllowsSubject(explicitStream, n.subject)
      return classOk && streamOk
    }

    if (r.mode === 'all') return true
    if (batchText) {
      if (batchText.includes('10') && n.klass !== 'Class 10') return false
      if (batchText.includes('11') && !batchText.includes('12') && n.klass !== 'Class 11') return false
      if (batchText.includes('12') && n.klass !== 'Class 12') return false
      if (batchText.includes('pcb') && n.subject === 'Maths') return false
      if (batchText.includes('pcm') && !batchText.includes('pcmb') && n.subject === 'Biology') return false
      if (batchText.includes('nda') && n.subject === 'Biology') return false
    }
    return true
  })
}

/* Filter 10-Year Solved Board Question Papers cleanly by enrolled student Class & Stream */
export function resolveStudentPyq(allPyq, student = {}) {
  const explicitClass = student?.noteClass || ''
  const explicitStream = student?.noteStream || 'PCMB'
  const batchText = `${student?.batch || ''} ${student?.classGroup || ''} ${student?.course || ''}`.toLowerCase()

  return (allPyq || []).filter((p) => {
    const streamOk = streamAllowsSubject(explicitStream, p.subject)
    if (!streamOk) return false
    if (explicitClass === 'All') return true
    if (explicitClass === 'Class 10') return p.klass === 'Class 10'
    if (explicitClass === 'Class 12') return p.klass === 'Class 12'
    if (explicitClass === 'Class 11') return p.klass === 'Class 12'
    if (batchText.includes('10') && !batchText.includes('12')) return p.klass === 'Class 10'
    if (batchText.includes('12')) return p.klass === 'Class 12'
    return true
  })
}
