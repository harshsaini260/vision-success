/* Apple's update service: phones report problems with a pass here. Kept in Vercel's logs. */
export const dynamic = 'force-dynamic'

export async function POST(req) {
  const { logs = [] } = await req.json().catch(() => ({}))
  for (const l of logs.slice(0, 20)) console.warn('[apple wallet]', String(l).slice(0, 500))
  return new Response(null, { status: 200 })
}
