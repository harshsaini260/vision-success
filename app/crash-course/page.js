import { SITE } from '@/lib/site'
import { CRASH, CRASH_PATH, CRASH_FAQ } from '@/lib/crash'
import CrashCourse from '@/components/crash/CrashCourse'

/* ─── /crash-course — server shell: metadata and structured data ───
   The page the Meta ads land on. /board-crash-course-una redirects here. */

const URL_ = `${SITE.url}${CRASH_PATH}`
const TITLE = 'Board Crash Course in Una — 1 Month, ₹5,000 per Subject | Class 10 & 12'
const DESC =
  'One-month Board Crash Course at Vision Success, Una, from 8 December: full syllabus revision and 3 mock tests checked on the ' +
  'board pattern under Surinder Sir. Class 10 & 12, CBSE & HP Board. ₹5,000 per subject.'

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL_ },
  openGraph: {
    title: 'Board Crash Course — 1 month, ₹5,000 per subject',
    description: DESC,
    url: URL_,
    siteName: SITE.name,
    locale: 'en_IN',
    type: 'website',
    images: [{ url: `/video/${CRASH.film}-poster.jpg`, width: 720, height: 1280 }],
  },
  twitter: { card: 'summary_large_image', title: 'Board Crash Course — 1 month, ₹5,000 per subject', description: DESC },
}

const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${CRASH.name} — Class 10 & 12 (CBSE & HP Board)`,
    description: DESC,
    url: URL_,
    provider: { '@id': `${SITE.url}/#organization` },
    inLanguage: ['en-IN', 'hi-IN'],
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Onsite',
      startDate: CRASH.start.slice(0, 10),
      courseWorkload: 'P1M',
      location: { '@type': 'Place', name: SITE.name, address: SITE.address },
      instructor: { '@id': `${SITE.url}/#surinder` },
    },
    offers: {
      '@type': 'Offer',
      price: CRASH.price,
      priceCurrency: 'INR',
      category: 'per subject',
      availability: 'https://schema.org/InStock',
      url: URL_,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CRASH_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <CrashCourse />
    </>
  )
}
