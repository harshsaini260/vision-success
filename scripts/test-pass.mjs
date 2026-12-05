/* Self-check for the Vision Pass: node scripts/test-pass.mjs
   lib/pass.js (codes, tiers, desk actions) and lib/wallet.js (a .pkpass signed with a throwaway
   certificate, verified by OpenSSL; the Apple and Google pass shapes; the Apple update token). */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const tmp = mkdtempSync(join(tmpdir(), 'vpass-'))
const ssl = (...a) => execFileSync('openssl', a, { cwd: tmp, stdio: 'pipe' })
// a throwaway CA standing in for Apple's WWDR, and a pass certificate it signed
ssl('req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', 'ca.key', '-out', 'ca.pem', '-days', '2', '-subj', '/CN=Test WWDR')
ssl('req', '-newkey', 'rsa:2048', '-nodes', '-keyout', 'pass.key', '-out', 'pass.csr', '-subj', '/CN=pass.test.vision')
ssl('x509', '-req', '-in', 'pass.csr', '-CA', 'ca.pem', '-CAkey', 'ca.key', '-CAcreateserial', '-out', 'pass.pem', '-days', '2')
const rd = (f) => readFileSync(join(tmp, f), 'utf8')
Object.assign(process.env, {
  APPLE_PASS_TYPE_ID: 'pass.test.vision', APPLE_TEAM_ID: 'TEAM123456',
  APPLE_PASS_CERT: rd('pass.pem'), APPLE_PASS_KEY: rd('pass.key'), APPLE_WWDR_CERT: rd('ca.pem'),
  GOOGLE_WALLET_ISSUER_ID: '3388000000000000000', GOOGLE_WALLET_SA_EMAIL: 'sa@test.iam.gserviceaccount.com', GOOGLE_WALLET_SA_KEY: rd('pass.key'),
})

const P = await import('../lib/pass.js')
const W = await import('../lib/wallet.js')

// ── lib/pass.js
const codes = new Set(Array.from({ length: 2000 }, P.newCode))
assert.equal(codes.size, 2000, 'codes collide')
for (const c of codes) assert.match(c, P.PASS_CODE)
assert.equal(P.fmtCode('ABCD2345'), 'ABCD 2345')
assert.deepEqual([0, 299, 300, 799, 800, 1500, 9999].map((n) => P.tierOf(n).tier.name), ['Aspirant', 'Aspirant', 'Ranker', 'Ranker', 'Topper', 'Legend', 'Legend'])
assert.equal(P.tierOf(150).toNext, 150)
assert.equal(P.tierOf(150).progress, 0.5)
assert.equal(P.tierOf(2000).next, null)
assert.equal(P.shortName('aarav kumar sharma'), 'Aarav S.')
assert.equal(P.shortName(''), 'Student')
assert.equal(P.firstName('  riya   verma'), 'Riya')
assert.equal(P.whenLabel('2026-12-08', '10:00 AM'), '8 Dec · 10:00 AM')
assert.equal(P.whenLabel('', ''), '')

const g = P.guestPass('ABCD2345', { fullName: 'riya verma', phone: '9876543210', course: 'JEE', preferredDate: '2026-12-08', preferredTime: '10:00 AM' })
assert.deepEqual(Object.keys(g).sort(), ['code', 'course', 'createdAtISO', 'first', 'kind', 'points', 'redeemedAt', 'updatedAt', 'visits', 'when'], 'guest fields must match firestore.rules exactly')
assert.ok(!JSON.stringify(g).includes('9876543210'), 'a pass never carries the phone number')
const s = P.studentPass('WXYZ6789', { id: 'stu1', name: 'aarav sharma', batch: 'Class 12 foundation', board: 'CBSE', streak: 4, lastExamPercent: 81.6 })
assert.equal(s.first, 'Aarav S.')
assert.equal(s.points, P.WELCOME.pts)
assert.equal(s.est, 82)
const after = P.earn(s, P.EARN.find((x) => x.k === 'mock'))
assert.equal(after.points, s.points + 50)
assert.equal(after.visits, 0)
assert.equal(P.earn(s, P.EARN[0]).visits, 1)
assert.equal(P.earn(s, P.EARN.find((x) => x.k === 'pyq')).points, s.points + 25)
let many = s
for (let i = 0; i < 20; i++) many = { ...many, ...P.earn(many, P.EARN[0]) }
assert.equal(many.log.length, 12, 'the log keeps 12 lines')
assert.equal(P.latestNote(after).text, '+50 Vision Points · Mock test written')
assert.ok(P.redeem(g).redeemedAt)
assert.ok(P.nudgeOf(g).length < 120 && P.nudgeOf(s).length < 120)
assert.equal(P.nudgeOf(g), P.nudgeOf({ ...g }), 'the same pass keeps the same line')

// ── lib/wallet.js: Apple
const pj = W.passJson({ ...s, ...after })
assert.equal(pj.serialNumber, 'WXYZ6789')
assert.equal(pj.maxDistance, 50)
assert.equal(pj.locations[0].latitude, P.DOOR.lat)
assert.equal(pj.storeCard.primaryFields[0].value, 100)
assert.ok(pj.webServiceURL.endsWith('/api/wallet'))
assert.equal(pj.authenticationToken, W.authToken('WXYZ6789'))
assert.ok(pj.authenticationToken.length >= 16)
assert.notEqual(W.authToken('WXYZ6789'), W.authToken('WXYZ6788'))
assert.equal(W.passJson(g).storeCard.headerFields[0].value, 'Valid')
assert.equal(W.passJson({ ...g, redeemedAt: 'x' }).storeCard.headerFields[0].value, 'Redeemed')

const png = Buffer.from('89504e470d0a1a0a', 'hex')
const buf = W.pkpass(pj, { 'icon.png': png })
// read our stored zip back
const files = {}
for (let i = 0; buf.readUInt32LE(i) === 0x04034b50;) {
  const size = buf.readUInt32LE(i + 18), nlen = buf.readUInt16LE(i + 26)
  files[buf.subarray(i + 30, i + 30 + nlen).toString()] = buf.subarray(i + 30 + nlen, i + 30 + nlen + size)
  i += 30 + nlen + size
}
assert.deepEqual(Object.keys(files).sort(), ['icon.png', 'manifest.json', 'pass.json', 'signature'])
assert.equal(JSON.parse(files['pass.json']).serialNumber, 'WXYZ6789')
writeFileSync(join(tmp, 'manifest.json'), files['manifest.json'])
writeFileSync(join(tmp, 'signature'), files.signature)
ssl('cms', '-verify', '-binary', '-inform', 'DER', '-in', 'signature', '-content', 'manifest.json', '-CAfile', 'ca.pem', '-purpose', 'any', '-out', 'verified.out')
assert.equal(readFileSync(join(tmp, 'verified.out'), 'utf8'), files['manifest.json'].toString(), 'signature verifies against the manifest')

// ── Apple's update-service check
const req = (auth) => ({ headers: new Headers(auth ? { authorization: auth } : {}) })
assert.equal(W.appleCallOk(req(`ApplePass ${W.authToken('WXYZ6789')}`), 'pass.test.vision', 'WXYZ6789'), true)
assert.equal(W.appleCallOk(req(`ApplePass ${W.authToken('WXYZ6789')}`), 'pass.other', 'WXYZ6789'), false)
assert.equal(W.appleCallOk(req(`ApplePass ${W.authToken('WXYZ6788')}`), 'pass.test.vision', 'WXYZ6789'), false)
assert.equal(W.appleCallOk(req(''), 'pass.test.vision', 'WXYZ6789'), false)

// ── Google
const go = W.googleObject(s)
assert.equal(go.id, '3388000000000000000.vs-WXYZ6789')
assert.equal(go.merchantLocations[0].longitude, P.DOOR.lng)
assert.equal(go.barcode.value, P.passUrl('WXYZ6789'))
const save = W.googleSaveUrl(go)
const [, body] = save.split('/save/')[1].split('.')
assert.equal(JSON.parse(Buffer.from(body, 'base64url')).payload.genericObjects[0].id, go.id)

console.log('vision pass: all checks passed')

// ── crash seats and the door (lib/pass.js)
{
  const c = P.crashPass('ABCD2345', { fullName: 'riya verma', klass: 'Class 12', subjects: ['Maths', 'Physics'], startLabel: '8 December' })
  assert.deepEqual(Object.keys(c).sort(), ['code', 'course', 'createdAtISO', 'first', 'kind', 'points', 'redeemedAt', 'updatedAt', 'visits', 'when'], 'crash fields must match firestore.rules')
  assert.deepEqual(P.crashSubjects(c), ['Maths', 'Physics'])
  const wc = W.passJson(c)
  assert.equal(wc.storeCard.secondaryFields[1].value, '₹10,000')
  assert.equal(W.googleObject(c).subheader.defaultValue.value.startsWith('Reserved'), true)
  const t0 = new Date('2026-12-03T10:32:00Z')                     // 16:02 in India
  const s1 = P.doorStep(null, t0)
  assert.equal(s1.dir, 'in'); assert.equal(s1.fields.inTime, '16:02')
  assert.equal(P.doorStep({ inTime: '16:02', inAt: t0.toISOString() }, new Date(t0.getTime() + 20000)).dir, 'again')
  const s2 = P.doorStep({ inTime: '16:02', inAt: t0.toISOString(), outTime: '' }, new Date('2026-12-03T12:47:00Z'))
  assert.equal(s2.dir, 'out'); assert.equal(s2.fields.outTime, '18:17')
  assert.equal(P.doorStep({ inTime: '16:02', outTime: '18:17' }).dir, 'done')
  assert.equal(P.istDay(new Date('2026-12-03T20:00:00Z')).ymd, '2026-12-04')    // 01:30 the next day in India
  assert.equal(P.doorDuration(null, null, '16:02', '18:17'), '2h 15m')
  const pp = P.parentPass('PARENT23', { id: 'stu1', name: 'aarav sharma', fatherName: 'Rajesh Sharma', batch: 'Class 12 foundation', board: 'CBSE', lastExamPercent: 86 }, 'WXYZ6789', s)
  assert.equal(pp.kind, 'parent')
  assert.equal(pp.guardianOf, 'Aarav S.')
  assert.ok(P.nudgeOf(pp).length < 120)
  assert.equal(W.passJson(pp).storeCard.primaryFields[0].value, 'Aarav S.')
  assert.ok(W.googleObject(pp).cardTitle.defaultValue.value.includes('Guardian'))
  console.log('crash seats, parent passes and the door: checks passed')
}
