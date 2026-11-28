import { googleObject, googleReady, googleSaveUrl, readPass } from '@/lib/wallet'

/* "Add to Google Wallet": a redirect to Google's save page with the signed pass. */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req, { params }) {
  const { code } = await params
  if (!googleReady()) return new Response('Google Wallet is not switched on yet.', { status: 404 })
  const p = await readPass(code)
  if (!p) return new Response('No such pass.', { status: 404 })
  return Response.redirect(googleSaveUrl(googleObject(p)), 302)
}
