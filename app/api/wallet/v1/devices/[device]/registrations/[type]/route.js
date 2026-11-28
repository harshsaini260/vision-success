import { DEVICE, appleReady, readPass } from '@/lib/wallet'
import { getDocRest } from '@/lib/firestoreRest'

/* Apple's update service: which of this phone's passes changed since it last asked. */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req, { params }) {
  const { device, type } = await params
  if (!appleReady() || type !== process.env.APPLE_PASS_TYPE_ID?.trim() || !DEVICE.test(device)) return new Response(null, { status: 404 })
  const since = new URL(req.url).searchParams.get('passesUpdatedSince') || ''
  const d = await getDocRest(`walletDevices/${device}`).catch(() => null)
  const passes = (await Promise.all((d?.serials || []).map(readPass))).filter(Boolean)
  const changed = passes.filter((p) => !since || (p.updatedAt || '') > since)
  if (!changed.length) return new Response(null, { status: 204 })
  const lastUpdated = passes.map((p) => p.updatedAt || '').sort().pop()
  return Response.json({ serialNumbers: changed.map((p) => p.code), lastUpdated })
}
