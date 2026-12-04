import Link from 'next/link'
import { SITE, OG_IMAGE, wa } from '@/lib/site'

const URL_ = `${SITE.url}/privacy-policy`
const UPDATED = 'December 4, 2026'
const DESC =
  'Simple Privacy Policy for Vision Success Coaching Institute, Una (HP): how we handle student enquiries, attendance passes, mock results, and parent portal logins.'

export const metadata = {
  title: 'Privacy Policy — Vision Success Coaching Institute, Una',
  description: DESC,
  alternates: { canonical: URL_ },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Privacy Policy — Vision Success, Una',
    description: DESC,
    url: URL_,
    siteName: SITE.name,
    locale: 'en_IN',
    type: 'website',
  },
}

const SECTIONS = [
  {
    id: 'who',
    title: '1. Who we are',
    body: [
      `This Privacy Policy explains how ${SITE.name} ("Vision Success", "we", "our") handles basic personal information collected on ${SITE.url} and at our coaching centre at ${SITE.address}.`,
      'We are an offline and digital-assisted coaching institute preparing students for NDA, JEE, NEET, CUET, SAT, IELTS, Merchant Navy, and Class 9–12 board examinations.',
    ],
  },
  {
    id: 'collect',
    title: '2. Information we collect',
    points: [
      'Enquiries & Demo Bookings: When you book a free demo class or counselling slot, we collect your name, parent/guardian name (if shared), phone or WhatsApp number, email address (optional), and course/class interest.',
      'Enrolled Students & Parents: For admitted students, we maintain batch details, roll number, daily institute check-in/out timings, teacher checkout remarks, mock test scores, fee status, and portal login IDs issued by institute staff.',
      'QR Vision Passes & Wallets: Student, Parent, and Demo QR passes contain minimal display fields needed at the front desk. Adding a pass to Apple Wallet or Google Wallet stores the card locally on your phone; we never track your live background location.',
      'Camera Access (Desk Scanner Only): When authorized staff use the built-in QR scanner inside the admin panel, camera frames are read locally in the browser to scan pass codes and are never recorded or uploaded as video.',
      'Cookies & Basic Analytics: Essential session storage and hosting cookies keep portal logins working securely, and aggregate website analytics (such as Google Analytics) help us understand which course pages students and parents visit most. We never sell personal data to advertisers.',
    ],
  },
  {
    id: 'use',
    title: '3. How we use this information',
    points: [
      'To confirm demo classes, answer admission questions, and call or WhatsApp students and parents about batch timings.',
      'To share daily gate arrival/departure timings, classroom remarks, mock test performance, fee receipts, and handwritten study notes through the Parent & Student Portal.',
      'To maintain classroom safety, discipline, and accurate academic records at our Una institute.',
    ],
  },
  {
    id: 'sharing',
    title: '4. Who can see your data',
    body: [
      'We never sell, rent, or share student or parent phone numbers, marks, or personal details with marketers or unrelated third parties.',
      'Your details are visible only to Vision Success staff, the enrolled student, their linked parent/guardian, and essential service infrastructure providers (such as Vercel for web hosting and Google Firebase for secure portal login and database storage).',
    ],
  },
  {
    id: 'whatsapp',
    title: '5. WhatsApp, phone & SMS messages',
    body: [
      'When you submit a booking form or enroll at the institute, you agree that we may contact the student or parent via phone call, SMS, or WhatsApp regarding demo classes, attendance alerts, fee reminders, or test results. You can opt out of non-essential messages at any time by telling us on WhatsApp.',
    ],
  },
  {
    id: 'rights',
    title: '6. Corrections & account removal',
    body: [
      'Students and parents can request to view, update, or permanently delete their enquiry details, portal login, passes, or attendance records at any time.',
      `Simply contact ${SITE.contactName} on WhatsApp at ${SITE.phoneDisplay} or email ${SITE.email}, and our admin team will remove or update the record promptly.`,
    ],
  },
  {
    id: 'contact',
    title: '7. Contact us',
    body: [
      `${SITE.name}`,
      `${SITE.address}`,
      `Phone / WhatsApp: ${SITE.phoneDisplay} (${SITE.hours})`,
      `Email: ${SITE.email}`,
    ],
  },
]

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
    { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: URL_ },
  ],
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <section
        className="px-5 pt-28 pb-10 md:pt-36"
        style={{ background: 'radial-gradient(120% 80% at 70% 0%, var(--ink-3) 0%, var(--ink) 70%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] tracking-[0.3em] uppercase" style={{ color: 'var(--accent)', fontFamily: 'var(--font-engrave)' }}>
            Privacy Policy · Last updated {UPDATED}
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl leading-tight" style={{ fontFamily: 'var(--font-display)', color: 'var(--bone)' }}>
            Simple, honest privacy for students &amp; parents.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
            We are an educational coaching institute in Una, Himachal Pradesh. We collect only the details needed to teach your child, share attendance and test progress, and keep you informed — nothing extra, and never sold.
          </p>
        </div>
      </section>

      <section className="section-padding pt-6" style={{ background: 'var(--ink)' }}>
        <div className="max-w-3xl mx-auto space-y-6">
          {SECTIONS.map((sec) => (
            <article
              key={sec.id}
              id={sec.id}
              className="rounded-2xl p-5 sm:p-6 space-y-3"
              style={{
                background: 'var(--ink-3)',
                border: '1px solid var(--hairline)',
              }}
            >
              <h2 className="text-xl sm:text-2xl font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-light)' }}>
                {sec.title}
              </h2>

              {sec.body?.map((p, i) => (
                <p key={i} className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                  {p}
                </p>
              ))}

              {sec.points && (
                <ul className="space-y-2.5 pl-5 list-disc text-sm sm:text-base leading-relaxed" style={{ color: 'var(--bone-dim)' }}>
                  {sec.points.map((pt, i) => {
                    const idx = pt.indexOf(':')
                    if (idx > 0 && idx < 40) {
                      return (
                        <li key={i}>
                          <strong style={{ color: 'var(--bone)' }}>{pt.slice(0, idx + 1)}</strong>
                          {pt.slice(idx + 1)}
                        </li>
                      )
                    }
                    return <li key={i}>{pt}</li>
                  })}
                </ul>
              )}
            </article>
          ))}

          <div
            className="rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{
              background: 'rgba(var(--accent-rgb), 0.08)',
              border: '1px solid rgba(var(--accent-rgb), 0.28)',
            }}
          >
            <div>
              <h3 className="text-base sm:text-lg font-semibold" style={{ color: 'var(--bone)', fontFamily: 'var(--font-display)' }}>
                Questions or want a record updated or removed?
              </h3>
              <p className="text-sm mt-1" style={{ color: 'var(--bone-dim)' }}>
                Reach {SITE.contactName} directly at the Una desk or email {SITE.email}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={wa(`Namaste ${SITE.contactName}! I have a question regarding Vision Success Privacy Policy / student records.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-4 py-2.5 rounded-xl text-sm font-semibold"
              >
                WhatsApp Us
              </a>
              <Link href="/" className="btn-ghost px-4 py-2.5 rounded-xl text-sm">
                Back Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
