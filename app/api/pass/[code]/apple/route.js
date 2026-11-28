import { appleReady, applePass, readPass } from '@/lib/wallet'

/* "Add to Apple Wallet": the signed .pkpass for one pass. */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req, { params }) {
  const { code } = await params
  if (!appleReady()) return new Response('Apple Wallet is not switched on yet.', { status: 404 })
  const p = await readPass(code)
  if (!p) return new Response('No such pass.', { status: 404 })
  return new Response(await applePass(p, new URL(req.url).origin), {
    headers: {
      'Content-Type': 'application/vnd.apple.pkpass',
      'Content-Disposition': `attachment; filename="VisionPass-${p.code}.pkpass"`,
      'Cache-Control': 'no-store',
    },
  })
}
