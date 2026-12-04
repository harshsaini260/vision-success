/* ─── THE VISION PASS IN THE PHONE'S OWN WALLET (server only) ───
   lib/pass.js says what a pass is. This file turns one into an Apple Wallet
   .pkpass or a Google Wallet "save" link, and pushes a changed pass to the
   phones that saved it, so a stamp or new points land on the lock screen.

   Each wallet switches itself on when its keys are in Vercel's environment:
     Apple  (a paid Apple Developer account, a Pass Type ID and its certificate)
            APPLE_PASS_TYPE_ID, APPLE_TEAM_ID, APPLE_PASS_CERT (PEM),
            APPLE_PASS_KEY (PEM, unencrypted), APPLE_WWDR_CERT (Apple WWDR G4, PEM)
     Google (a free Google Pay & Wallet Console issuer and a service account linked to it)
            GOOGLE_WALLET_ISSUER_ID, GOOGLE_WALLET_SA_EMAIL, GOOGLE_WALLET_SA_KEY (PEM)
   Until then no wallet button shows and the pass page works on its own.

   Both passes carry the door (lib/pass.js DOOR), so within 50 m the phone
   itself shows the pass with its line. Nothing here reads or keeps anyone's
   location: the wallet compares on the phone.

   Everything is made with Node's own crypto and http2, no SDK: the .pkpass is
   a stored zip, its signature a detached CMS SignedData written out below,
   the Apple update a bare APNs push, the Google update two REST calls. */

import http2 from 'node:http2'
import { createHash, createHmac, createPrivateKey, createSign, timingSafeEqual } from 'node:crypto'
import { SITE } from './site.js'
import { DOOR, DIRECTIONS, GUEST_PERK, PASS_CODE, crashSubjects, fmtCode, latestNote, nudgeOf, passUrl, tierOf } from './pass.js'
import { CRASH } from './crash.js'
import { getDocRest, patchDocRest } from './firestoreRest.js'

const env = (k) => (process.env[k] || '').replace(/\\n/g, '\n').trim()
export const appleReady = () => ['APPLE_PASS_TYPE_ID', 'APPLE_TEAM_ID', 'APPLE_PASS_CERT', 'APPLE_PASS_KEY', 'APPLE_WWDR_CERT'].every((k) => env(k))
export const googleReady = () => ['GOOGLE_WALLET_ISSUER_ID', 'GOOGLE_WALLET_SA_EMAIL', 'GOOGLE_WALLET_SA_KEY'].every((k) => env(k))
export const walletStatus = () => ({ apple: appleReady(), google: googleReady() })

const INK = '#060E1B', BONE = '#F1F5FA', GOLD = '#E5C158'
const rgb = (hex) => `rgb(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)})`

/* What every wallet shows, in one place: the front of the card and its back. */
function faces(p) {
  if (p.kind === 'parent') {
    const t = tierOf(p.points)
    const ds = p.doorSummary
    const doorText = ds?.outText
      ? `In ${ds.inText} · Out ${ds.outText}`
      : ds?.inText
        ? `At institute since ${ds.inText}`
        : 'Open /portal for live status'
    const last = (p.log || []).slice(-4).reverse().map((l) => (l.pts ? `+${l.pts} ${l.t}` : l.t)).join('\n')
    return {
      header: { key: 'door', label: 'TODAY', value: ds?.outText ? `Out ${ds.outText}` : ds?.inText ? `In ${ds.inText}` : t.tier.name, changeMessage: '%@' },
      primary: { key: 'student', label: 'GUARDIAN PASS', value: p.guardianOf || 'Student' },
      secondary: [
        { key: 'parent', label: 'PARENT', value: p.first },
        { key: 'est', label: 'EST. BOARD SCORE', value: p.est ? `${p.est}%` : 'After 1st mock', changeMessage: 'Estimated board score: %@' },
      ],
      auxiliary: [
        { key: 'doorFull', label: 'DOOR TIMING', value: doorText },
        { key: 'points', label: 'VISION POINTS', value: `${p.points || 0} pts · ${t.tier.name}` },
        ...(p.batch ? [{ key: 'batch', label: 'BATCH', value: p.batch }] : []),
      ],
      back: [
        ...(last ? [{ key: 'latest', label: 'Recent updates', value: last }] : []),
        { key: 'portal', label: 'Full Parent Portal', value: `Sign in at ${SITE.url}/portal to read today's teacher remarks, full 30-day attendance timings, and mock test scorecards.` },
      ],
    }
  }
  if (p.kind === 'student') {
    const t = tierOf(p.points)
    const last = (p.log || []).slice(-3).reverse().map((l) => (l.pts ? `+${l.pts} ${l.t}` : l.t)).join('\n')
    return {
      header: { key: 'tier', label: 'TIER', value: t.tier.name, changeMessage: 'You are a %@ now.' },
      primary: { key: 'points', label: 'VISION POINTS', value: p.points || 0, changeMessage: 'Vision Points: %@' },
      secondary: [
        { key: 'name', label: 'MEMBER', value: p.first },
        { key: 'est', label: 'EST. BOARD SCORE', value: p.est ? `${p.est}%` : 'After your first mock', changeMessage: 'Estimated board score: %@' },
      ],
      auxiliary: [
        { key: 'streak', label: 'STREAK', value: `${p.streak || 0} days` },
        { key: 'next', label: t.next ? `TO ${t.next.name.toUpperCase()}` : 'TIER', value: t.next ? `${t.toNext} pts` : 'Top tier' },
        ...(p.batch ? [{ key: 'batch', label: 'BATCH', value: p.batch }] : []),
      ],
      back: [
        ...(last ? [{ key: 'latest', label: 'Latest', value: last }] : []),
        { key: 'how', label: 'How points work', value: 'Show this card at the desk. +10 for showing up, +20 for homework done, +50 for every mock test, +100 for top of the batch. Ranker at 300, Topper at 800, Legend at 1500.' },
      ],
    }
  }
  if (p.kind === 'crash') {
    const subs = crashSubjects(p)
    return {
      header: { key: 'status', label: 'STATUS', value: p.redeemedAt ? 'Joined' : 'Reserved', changeMessage: 'Board Crash Course: %@' },
      primary: { key: 'course', label: 'SEAT', value: 'Board Crash Course' },
      secondary: [
        { key: 'name', label: 'STUDENT', value: p.first },
        { key: 'fee', label: 'COURSE FEE', value: `₹${(CRASH.price * Math.max(1, subs.length)).toLocaleString('en-IN')}` },
      ],
      auxiliary: [
        { key: 'subjects', label: 'CLASS & SUBJECTS', value: p.course },
        { key: 'when', label: 'STARTS', value: String(p.when || '').replace(/^Starts /, '') },
      ],
      back: [{ key: 'how', label: 'How it works', value: `Show this ticket at the desk of ${SITE.name}, pay the course fee, and the desk stamps it joined. ${CRASH.length}, full syllabus revision, ${CRASH.mocks} mock tests checked on the board pattern.` }],
    }
  }
  return {
    header: { key: 'status', label: 'STATUS', value: p.redeemedAt ? 'Redeemed' : 'Valid', changeMessage: 'Your Vision Pass: %@' },
    primary: { key: 'perk', label: 'ADMIT ONE', value: 'Free demo class' },
    secondary: [
      { key: 'name', label: 'GUEST', value: p.first },
      { key: 'plus', label: 'PLUS', value: 'Free counselling' },
    ],
    auxiliary: [
      ...(p.course ? [{ key: 'course', label: 'COURSE', value: p.course }] : []),
      { key: 'when', label: 'WHEN', value: p.when || 'We call to fix the time' },
    ],
    back: [{ key: 'how', label: 'How it works', value: `Show this pass at the desk of ${SITE.name}. They scan it, and your ${GUEST_PERK.toLowerCase()} is yours.` }],
  }
}

// ──────────────────────────────────────────────── Apple Wallet
/* The token Apple's devices send back when they ask for updates. Derived, not stored: the pass key is already the server's secret. */
export const authToken = (code) => createHmac('sha256', env('APPLE_PASS_KEY')).update(`vision-pass:${code}`).digest('hex').slice(0, 40)

export function passJson(p, ids = { passTypeIdentifier: env('APPLE_PASS_TYPE_ID'), teamIdentifier: env('APPLE_TEAM_ID') }) {
  const f = faces(p)
  const right = (x) => ({ ...x, textAlignment: 'PKTextAlignmentRight' })
  return {
    formatVersion: 1, ...ids, serialNumber: p.code,
    organizationName: SITE.shortName, description: `${SITE.shortName} Vision Pass`, logoText: 'Vision Pass',
    backgroundColor: rgb(INK), foregroundColor: rgb(BONE), labelColor: rgb(GOLD),
    webServiceURL: `${SITE.url}/api/wallet`, authenticationToken: authToken(p.code),
    storeCard: {
      headerFields: [f.header],
      primaryFields: [f.primary],
      secondaryFields: [f.secondary[0], right(f.secondary[1])],
      auxiliaryFields: f.auxiliary,
      backFields: [
        ...f.back,
        { key: 'where', label: 'Find us', value: `${SITE.address}\n${DIRECTIONS}` },
        { key: 'call', label: 'Call or WhatsApp', value: SITE.phoneDisplay },
        { key: 'code', label: 'Your code', value: fmtCode(p.code) },
        { key: 'privacy', label: 'Your privacy', value: 'This pass appears near the institute because your phone checks where it is, on the phone. Nobody receives your location.' },
      ],
    },
    barcodes: [{ format: 'PKBarcodeFormatQR', message: passUrl(p.code), messageEncoding: 'iso-8859-1', altText: fmtCode(p.code) }],
    locations: [{ latitude: DOOR.lat, longitude: DOOR.lng, relevantText: nudgeOf(p) }],
    maxDistance: 50,
  }
}

/* The pictures, from the site's own public/wallet (fetched, so Vercel need not bundle them). */
const ART = ['icon.png', 'icon@2x.png', 'icon@3x.png', 'logo.png', 'logo@2x.png', 'logo@3x.png', 'strip.png', 'strip@2x.png', 'strip@3x.png']
let artCache = null
export async function walletArt(origin) {
  if (artCache) return artCache
  const got = await Promise.all(ART.map(async (n) => {
    const r = await fetch(`${origin}/wallet/${n}`)
    if (!r.ok) throw new Error(`wallet art ${n}: ${r.status}`)
    return [n, Buffer.from(await r.arrayBuffer())]
  }))
  return (artCache = Object.fromEntries(got))
}

/* The .pkpass: the files, a manifest of their SHA-1s, the manifest's CMS signature, all in one zip. */
export function pkpass(pass, files, signer) {
  const all = { 'pass.json': Buffer.from(JSON.stringify(pass)), ...files }
  const manifest = Buffer.from(JSON.stringify(Object.fromEntries(Object.entries(all).map(([n, b]) => [n, createHash('sha1').update(b).digest('hex')]))))
  const s = signer || { cert: env('APPLE_PASS_CERT'), key: env('APPLE_PASS_KEY'), wwdr: env('APPLE_WWDR_CERT') }
  return zip({ ...all, 'manifest.json': manifest, signature: cms(manifest, der(s.cert), createPrivateKey(s.key), der(s.wwdr)) })
}

// --- DER, as little as a detached CMS signature needs
const der = (pem) => Buffer.from(pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, ''), 'base64')
const len = (n) => {
  if (n < 128) return Buffer.from([n])
  const b = []
  for (let v = n; v > 0; v >>= 8) b.unshift(v & 255)
  return Buffer.from([0x80 | b.length, ...b])
}
const tlv = (tag, ...parts) => { const body = Buffer.concat(parts); return Buffer.concat([Buffer.from([tag]), len(body.length), body]) }
const seq = (...p) => tlv(0x30, ...p)
const set = (...p) => tlv(0x31, ...p.sort(Buffer.compare))
const ctx = (n, ...p) => tlv(0xa0 + n, ...p)
const oid = (s) => {
  const [a, b, ...rest] = s.split('.').map(Number), out = [a * 40 + b]
  for (const v of rest) { const enc = [v & 127]; for (let x = v >> 7; x > 0; x >>= 7) enc.unshift((x & 127) | 128); out.push(...enc) }
  return tlv(0x06, Buffer.from(out))
}
const NULL = Buffer.from([5, 0])
const utc = (d) => tlv(0x17, Buffer.from(d.toISOString().replace(/[-:T]/g, '').slice(2, 14) + 'Z'))
/* The children of a DER SEQUENCE, each as its whole TLV. */
function children(buf) {
  const out = []
  const head = (at) => {
    let l = buf[at + 1], h = 2
    if (l & 128) { const n = l & 127; l = 0; for (let k = 0; k < n; k++) l = (l << 8) | buf[at + 2 + k]; h = 2 + n }
    return { h, l }
  }
  const outer = head(0)
  for (let i = outer.h; i < outer.h + outer.l;) { const { h, l } = head(i); out.push(buf.subarray(i, i + h + l)); i += h + l }
  return out
}
/* Detached CMS SignedData over `content` (SHA-256, RSA), the signer's certificate and Apple's intermediate included. */
function cms(content, cert, key, wwdr, at = new Date()) {
  const tbs = children(cert)[0], f = children(tbs), i0 = f[0][0] === 0xa0 ? 1 : 0, serial = f[i0], issuer = f[i0 + 2]
  const sha256 = seq(oid('2.16.840.1.101.3.4.2.1'), NULL), DATA = '1.2.840.113549.1.7.1'
  const attrs = [
    seq(oid('1.2.840.113549.1.9.3'), set(oid(DATA))),
    seq(oid('1.2.840.113549.1.9.5'), set(utc(at))),
    seq(oid('1.2.840.113549.1.9.4'), set(tlv(0x04, createHash('sha256').update(content).digest()))),
  ]
  const signed = set(...attrs), signature = createSign('RSA-SHA256').update(signed).sign(key)
  // in the SignerInfo the attributes are [0] IMPLICIT: the same bytes as the SET that was signed, with its tag changed
  const signerInfo = seq(Buffer.from([2, 1, 1]), seq(issuer, serial), sha256, Buffer.concat([Buffer.from([0xa0]), signed.subarray(1)]), seq(oid('1.2.840.113549.1.1.1'), NULL), tlv(0x04, signature))
  const signedData = seq(Buffer.from([2, 1, 1]), set(sha256), seq(oid(DATA)), ctx(0, cert, wwdr), set(signerInfo))
  return seq(oid('1.2.840.113549.1.7.2'), ctx(0, signedData))
}

// --- a zip with nothing compressed (Wallet reads stored files)
const CRC = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 })
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
export function zip(files) {
  const local = [], central = []
  let off = 0
  for (const [name, data] of Object.entries(files)) {
    const n = Buffer.from(name), crc = crc32(data), h = Buffer.alloc(30), c = Buffer.alloc(46)
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt32LE(crc, 14); h.writeUInt32LE(data.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(n.length, 26)
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt32LE(crc, 16); c.writeUInt32LE(data.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(off, 42)
    local.push(h, n, data); central.push(c, n); off += 30 + n.length + data.length
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22), count = Object.keys(files).length
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(count, 8); end.writeUInt16LE(count, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16)
  return Buffer.concat([...local, cd, end])
}

/* Tell every phone that saved this pass to fetch it again (they then call /api/wallet/v1/passes/…).
   Returns how many Apple accepted, and the tokens Apple says are gone, so the caller can forget them. */
export async function apnsPush(tokens) {
  if (!tokens.length || !appleReady()) return { sent: 0, dead: [] }
  const client = http2.connect('https://api.push.apple.com', { cert: env('APPLE_PASS_CERT'), key: env('APPLE_PASS_KEY') })
  client.on('error', () => {})
  const one = (t) => new Promise((res) => {
    const req = client.request({ ':method': 'POST', ':path': `/3/device/${t}`, 'apns-topic': env('APPLE_PASS_TYPE_ID'), 'content-type': 'application/json' })
    const timer = setTimeout(() => { req.close(); res({ t, status: 0 }) }, 8000)
    req.on('response', (h) => { clearTimeout(timer); res({ t, status: h[':status'] }) })
    req.on('error', () => { clearTimeout(timer); res({ t, status: 0 }) })
    req.end('{}')
  })
  try {
    const out = await Promise.all(tokens.map(one))
    return { sent: out.filter((r) => r.status === 200).length, dead: out.filter((r) => r.status === 410 || r.status === 400).map((r) => r.t) }
  } finally {
    client.close()
  }
}

// ──────────────────────────────────────────────── Google Wallet
const gid = (code) => `${env('GOOGLE_WALLET_ISSUER_ID')}.vs-${code}`

export function googleObject(p, issuer = env('GOOGLE_WALLET_ISSUER_ID')) {
  const f = faces(p), v = (value) => ({ defaultValue: { language: 'en-IN', value: String(value) } })
  const mod = (x) => ({ id: x.key, header: x.label, body: String(x.value) })
  return {
    id: `${issuer}.vs-${p.code}`, classId: `${issuer}.vision-pass`, state: 'ACTIVE',
    cardTitle: v(p.kind === 'parent' ? `${SITE.shortName} · Guardian Pass` : `${SITE.shortName} · Vision Pass`),
    header: v(p.first),
    subheader: v(p.kind === 'parent' ? `Parent of ${p.guardianOf || 'Student'} · ${f.header.value}` : p.kind === 'student' ? `${f.header.value} · ${p.points || 0} Vision Points` : `${f.header.value} · ${GUEST_PERK}`),
    textModulesData: [f.primary, ...f.secondary.slice(1), ...f.auxiliary, ...f.back].map(mod),
    barcode: { type: 'QR_CODE', value: passUrl(p.code), alternateText: fmtCode(p.code) },
    hexBackgroundColor: INK,
    logo: { sourceUri: { uri: `${SITE.url}/wallet/logo-google.png` }, contentDescription: v(`${SITE.shortName} crest`) },
    heroImage: { sourceUri: { uri: `${SITE.url}/wallet/hero-google.png` }, contentDescription: v('Pola, the Vision Success polar bear') },
    merchantLocations: [{ latitude: DOOR.lat, longitude: DOOR.lng }],
    linksModuleData: { uris: [
      { id: 'pass', uri: passUrl(p.code), description: 'Your Vision Pass' },
      { id: 'door', uri: DIRECTIONS, description: 'Directions to the institute' },
      { id: 'call', uri: `tel:${SITE.phoneTel}`, description: `Call ${SITE.shortName}` },
    ] },
  }
}

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const jwt = (body, key) => {
  const head = b64({ alg: 'RS256', typ: 'JWT' }), payload = b64(body)
  return `${head}.${payload}.${createSign('RSA-SHA256').update(`${head}.${payload}`).sign(createPrivateKey(key), 'base64url')}`
}

/* The "Add to Google Wallet" link: a JWT signed by the service account, carrying the class and the object. */
export function googleSaveUrl(obj, keys = { email: env('GOOGLE_WALLET_SA_EMAIL'), key: env('GOOGLE_WALLET_SA_KEY') }) {
  const body = { iss: keys.email, aud: 'google', typ: 'savetowallet', iat: Math.floor(Date.now() / 1000), origins: [SITE.url], payload: { genericClasses: [{ id: obj.classId }], genericObjects: [obj] } }
  return `https://pay.google.com/gp/v/save/${jwt(body, keys.key)}`
}

async function googleToken() {
  const now = Math.floor(Date.now() / 1000)
  const assertion = jwt({ iss: env('GOOGLE_WALLET_SA_EMAIL'), scope: 'https://www.googleapis.com/auth/wallet_object.issuer', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }, env('GOOGLE_WALLET_SA_KEY'))
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
  })
  if (!r.ok) throw new Error('google token ' + r.status)
  return (await r.json()).access_token
}

/* Update the saved Google pass, and (once per log line) ping the phone with what changed.
   Google allows three of those pings per pass a day; more are shown on the card without a ping. */
export async function googlePush(p, note) {
  if (!googleReady()) return 'off'
  const token = await googleToken()
  const H = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  const url = `https://walletobjects.googleapis.com/walletobjects/v1/genericObject/${encodeURIComponent(gid(p.code))}`
  const { id, classId, ...fields } = googleObject(p)
  const r = await fetch(url, { method: 'PATCH', headers: H, body: JSON.stringify(fields) })
  if (r.status === 404) return 'not-saved'
  if (!r.ok) throw new Error('google patch ' + r.status)
  if (note) {
    await fetch(`${url}/addMessage`, {
      method: 'POST', headers: H,
      body: JSON.stringify({ message: { id: note.id.replace(/[^0-9A-Za-z]/g, ''), header: 'Vision Pass', body: note.text, messageType: 'TEXT_AND_NOTIFY' } }),
    }).catch(() => {})   // a repeat id is refused, which is the point: one ping per line
  }
  return 'updated'
}

// ──────────────────────────────────────────────── the pass, as the server reads it
/* passes/{code} is readable by its code alone (firestore.rules), so the server reads it the way a phone would. */
export const readPass = async (code) => (PASS_CODE.test(code || '') ? getDocRest(`passes/${code}`).catch(() => null) : null)
export const applePass = async (p, origin) => pkpass(passJson(p), await walletArt(origin))

// ──────────────────────────────────────────────── Apple's update service (/api/wallet/v1/…)
/* Which phones saved which pass, so a change can be pushed to them:
     walletDevices/{device} = { serials: [code…] }       which passes a phone holds
     passPush/{code}        = { tokens: { device: pushToken } }   where to push a pass
   A push token only works with the institute's own certificate, so these hold nothing worth stealing. */
export const DEVICE = /^[A-Za-z0-9]{1,128}$/
export const PUSH_TOKEN = /^[A-Fa-f0-9]{16,200}$/
/* Apple's call is genuine when it names our pass type and carries the token we put in that pass. */
export function appleCallOk(req, type, serial) {
  if (!appleReady() || type !== env('APPLE_PASS_TYPE_ID') || !PASS_CODE.test(serial || '')) return false
  const got = Buffer.from((req.headers.get('authorization') || '').replace(/^ApplePass\s+/, ''))
  const want = Buffer.from(authToken(serial))
  return got.length === want.length && timingSafeEqual(got, want)
}
const stamp = () => new Date().toISOString()
export async function registerDevice(device, code, pushToken) {
  const [d, t] = await Promise.all([getDocRest(`walletDevices/${device}`), getDocRest(`passPush/${code}`)])
  const serials = d?.serials || [], tokens = t?.tokens || {}
  const fresh = !serials.includes(code)
  await Promise.all([
    patchDocRest(`walletDevices/${device}`, { serials: fresh ? [...serials, code].slice(-20) : serials, at: stamp() }),
    patchDocRest(`passPush/${code}`, { tokens: Object.fromEntries(Object.entries({ ...tokens, [device]: pushToken }).slice(-10)), at: stamp() }),
  ])
  return fresh
}
export async function unregisterDevice(device, code) {
  const [d, t] = await Promise.all([getDocRest(`walletDevices/${device}`), getDocRest(`passPush/${code}`)])
  const { [device]: _gone, ...tokens } = t?.tokens || {}
  await Promise.all([
    d && patchDocRest(`walletDevices/${device}`, { serials: (d.serials || []).filter((s) => s !== code), at: stamp() }),
    t && patchDocRest(`passPush/${code}`, { tokens, at: stamp() }),
  ])
}

/* Send a changed pass to every wallet holding it. Safe to call any number of times: it only ever sends what passes/{code} already says. */
export async function pushPass(p) {
  const out = { apple: 0, google: 'off' }
  if (appleReady()) {
    const t = await getDocRest(`passPush/${p.code}`).catch(() => null)
    const tokens = t?.tokens || {}
    const { sent, dead } = await apnsPush(Object.values(tokens))
    out.apple = sent
    if (dead.length) await patchDocRest(`passPush/${p.code}`, { tokens: Object.fromEntries(Object.entries(tokens).filter(([, v]) => !dead.includes(v))), at: stamp() }).catch(() => {})
  }
  if (googleReady()) out.google = await googlePush(p, latestNote(p)).catch((e) => { console.error(e); return 'error' })
  return out
}
