/* ─── THE BOARD CRASH COURSE — every fact, in one place ───
   /crash-course, the homepage band, the fees page, the nav and the facts
   for answer engines all read this. What is allowed in here is what the
   owner confirmed (November 2026) and what Surinder Sir says in the ad:
     · 1 month, starting 8 December 2026 · Class 10 & 12 · CBSE & HP Board
     · ₹5,000 per subject — Class 10: Maths, Science; Class 12: Maths,
       Physics, Chemistry, Biology
     · full syllabus revision, 3 mock tests, every mock checked on the
       proper board pattern under his personal guidance, a free syllabus
       roadmap on WhatsApp
   Nothing else is promised. No seat count, no "guaranteed marks". */

import { SITE, wa } from '@/lib/site'

export const CRASH_PATH = '/crash-course'

export const CRASH = {
  name: 'Board Crash Course',
  price: 5000,
  per: 'per subject',
  start: '2026-12-08T09:00:00+05:30',
  startLabel: '8 December',
  length: '1 month',
  boards: 'CBSE & HP Board',
  mocks: 3,
  subjects: {
    'Class 10': ['Maths', 'Science'],
    'Class 12': ['Maths', 'Physics', 'Chemistry', 'Biology'],
  },
  film: 'crash-course-ad',
}

/* The two problems, in his words (from the ad). */
export const PAINS = [
  {
    big: '90%',
    quote: 'Sirf books padhne se 90% nahi aate.',
    line: 'Reading the chapter is not the same as writing the answer — under the clock, the way a board examiner wants it.',
  },
  {
    big: '15–20',
    quote: 'Exam hall mein time management aur paper presentation ki wajah se 15–20 marks cut ho jaate hain.',
    line: 'Those marks are not lost to what you do not know. They are lost to how the paper is written.',
  },
]

export const GETS = [
  { k: '01', t: 'Full syllabus revision', d: 'The whole syllabus, revised in one month — not only the chapters you like.' },
  { k: '02', t: '3 mock tests', d: 'Three full mock tests on the board pattern, before the board paper is real.' },
  { k: '03', t: 'Checked on the board pattern', d: 'Every mock marked the way a board examiner marks it, so every silly mistake is caught before the final.' },
  { k: '04', t: 'Surinder Sir’s personal guidance', d: 'The mocks are evaluated under his personal guidance — the NIT Hamirpur mathematician from The Surinder.' },
  { k: '05', t: 'A free syllabus roadmap', d: 'Your plan for the remaining syllabus, on WhatsApp, free — before you pay anything.' },
]

export const waReserve = (klass, subjects) =>
  wa(`Namaste ${SITE.contactName}! I want to join the Board Crash Course (starts ${CRASH.startLabel}). ` +
     `${klass}${subjects.length ? ` — ${subjects.join(', ')}` : ''}. Please tell me how to reserve my seat.`)
export const WA_ROADMAP = wa(`Namaste ${SITE.contactName}! Please send me the free syllabus roadmap for the Board Crash Course. I am in Class ___.`)

export const CRASH_FAQ = [
  { q: 'How much does the Board Crash Course cost?', a: `₹5,000 per subject. Take only the subjects you need — two subjects are ₹10,000, three are ₹15,000, and so on.` },
  { q: 'Which subjects are there?', a: 'Class 10: Maths and Science. Class 12: Maths, Physics, Chemistry and Biology.' },
  { q: 'When does it start, and how long is it?', a: 'It starts on 8 December 2026 and runs for one month, before the board exams.' },
  { q: 'Which boards is it for?', a: 'CBSE and HP Board, Class 10 and Class 12.' },
  { q: 'What happens in the month?', a: 'A full syllabus revision and three mock tests. Every mock test is checked on the proper board pattern, under Surinder Sir’s personal guidance, so every silly mistake is caught before the final exam.' },
  { q: 'What is the free syllabus roadmap?', a: 'A plan for the syllabus you still have left, sent to you on WhatsApp for free. Ask for it whether or not you join.' },
  { q: 'How do I join?', a: `WhatsApp or call ${SITE.phoneDisplay}, or come to Vision Success near the Old Bus Stand, Una. You can also book a free demo class first.` },
]
