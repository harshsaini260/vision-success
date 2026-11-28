import { notFound } from 'next/navigation'
import { PASS_CODE } from '@/lib/pass'
import { walletStatus } from '@/lib/wallet'
import VisionPass from '@/components/pass/VisionPass'

/* ─── /pass/<code> — server shell ───
   Private by nature: never indexed, never in the sitemap. The card itself
   is read live in the browser (components/pass/VisionPass.js); the server
   only says which wallets are switched on. */

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Your Vision Pass',
  description: 'Your Vision Pass for Vision Success, Una: show the QR at the desk.',
  robots: { index: false, follow: false },
  openGraph: { title: 'My Vision Pass · Vision Success', images: [{ url: '/wallet/og.png', width: 1200, height: 630 }] },
}

export default async function Page({ params }) {
  const { code } = await params
  if (!PASS_CODE.test(code)) notFound()
  return <VisionPass code={code} wallet={walletStatus()} />
}
