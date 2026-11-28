import { DEVICE, PUSH_TOKEN, appleCallOk, registerDevice, unregisterDevice } from '@/lib/wallet'

/* Apple's update service: a phone saved (POST) or removed (DELETE) a Vision Pass. */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req, { params }) {
  const { device, type, serial } = await params
  if (!DEVICE.test(device) || !appleCallOk(req, type, serial)) return new Response(null, { status: 401 })
  const { pushToken } = await req.json().catch(() => ({}))
  if (!PUSH_TOKEN.test(pushToken || '')) return new Response(null, { status: 400 })
  return new Response(null, { status: (await registerDevice(device, serial, pushToken)) ? 201 : 200 })
}

export async function DELETE(req, { params }) {
  const { device, type, serial } = await params
  if (!DEVICE.test(device) || !appleCallOk(req, type, serial)) return new Response(null, { status: 401 })
  await unregisterDevice(device, serial)
  return new Response(null, { status: 200 })
}
