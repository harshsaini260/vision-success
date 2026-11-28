import { appleCallOk, applePass, readPass } from '@/lib/wallet'

/* Apple's update service: the latest version of one pass, after a push told the phone it changed. */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req, { params }) {
  const { type, serial } = await params
  if (!appleCallOk(req, type, serial)) return new Response(null, { status: 401 })
  const p = await readPass(serial)
  if (!p) return new Response(null, { status: 404 })
  const modified = Math.floor(new Date(p.updatedAt || p.createdAtISO).getTime() / 1000) * 1000   // HTTP dates have whole seconds
  const since = Date.parse(req.headers.get('if-modified-since') || '')
  if (since && since >= modified) return new Response(null, { status: 304 })
  return new Response(await applePass(p, new URL(req.url).origin), {
    headers: { 'Content-Type': 'application/vnd.apple.pkpass', 'Last-Modified': new Date(modified).toUTCString(), 'Cache-Control': 'no-store' },
  })
}
