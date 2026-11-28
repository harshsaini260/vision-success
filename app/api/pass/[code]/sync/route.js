import { pushPass, readPass } from '@/lib/wallet'

/* The desk changed a pass (stamped it, added points): send what passes/{code} now says to every wallet holding it.
   No login needed: it can only ever re-send what the pass already says, and Google pings once per log line. */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 20

export async function POST(req, { params }) {
  const { code } = await params
  const p = await readPass(code)
  if (!p) return Response.json({ error: 'no such pass' }, { status: 404 })
  return Response.json(await pushPass(p))
}
