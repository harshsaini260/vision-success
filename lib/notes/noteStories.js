/* ─── SERVER-SIDE SYLLABUS ENRICHMENT ENGINE (ALL 50 CHAPTERS · CLASS 10–12) ───
   Combines everyday storytelling intuitions, mnemonics, active-recall flashcards,
   examiner mistake-vs-topper comparisons & deep multi-page Board numericals cleanly. */

import { ENRICH_C10 } from '@/lib/notes/enrichC10'
import { ENRICH_C11 } from '@/lib/notes/enrichC11'
import { ENRICH_C12 } from '@/lib/notes/enrichC12'

export const NOTE_ENRICHMENTS = {
  ...ENRICH_C10,
  ...ENRICH_C11,
  ...ENRICH_C12,
}

export function enrichNote(note) {
  if (!note) return note
  const e = NOTE_ENRICHMENTS[note.id]
  if (!e) return note

  const basePages = Array.isArray(note.pages) ? note.pages : []
  const existingHeadings = new Set(basePages.map((p) => p.heading))
  const extra = (e.extraPages || []).filter((p) => p && !existingHeadings.has(p.heading))

  return {
    ...note,
    labId: e.labId || note.labId || 'traps',
    story: note.story || e.story || '',
    mnemonic: note.mnemonic || e.mnemonic || '',
    flashcards: Array.isArray(note.flashcards) && note.flashcards.length ? note.flashcards : (e.flashcards || []),
    mistakes: Array.isArray(note.mistakes) && note.mistakes.length ? note.mistakes : (e.mistakes || []),
    practice: Array.isArray(note.practice) && note.practice.length ? note.practice : (e.practice || []),
    pages: [...basePages, ...extra],
  }
}
