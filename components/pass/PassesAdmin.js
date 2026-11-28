'use client'

import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { collection, doc, getDocs, setDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { PASS_CODE, PASS_PATH, fmtCode, newCode, passUrl, studentPass, tierOf } from '@/lib/pass'

/* ─── ADMIN · VISION PASSES ───
   Every pass in one place: the guest passes booked demo classes made, and
   the member cards. Enrolled students (students/, the app's own records)
   get a card with one tap, and it goes to their WhatsApp from here.
   Stamping and points happen on the pass itself: scan its QR with this
   phone (signed in here) and the desk buttons appear under the card. */

const phoneOf = (raw) => {
  const d = String(raw || '').replace(/\D/g, '')
  return d.length === 10 ? `91${d}` : d.length === 12 && d.startsWith('91') ? d : ''
}
const sendCard = (s, p) => {
  const n = phoneOf(s.phone)
  const text = `Namaste ${String(s.name || '').split(' ')[0]}! Your Vision Pass from Vision Success is ready 🎟️\n${passUrl(p.code)}\n\nShow it at the desk to collect Vision Points. Open the link to add it to your phone's wallet.`
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`
}
const chip = (on) => ({
  background: on ? 'rgba(var(--accent-rgb),0.14)' : 'rgba(255,255,255,0.04)',
  border: `1px solid ${on ? 'rgba(var(--accent-rgb),0.45)' : 'rgba(255,255,255,0.1)'}`,
  color: on ? 'var(--accent)' : 'rgba(240,234,214,0.55)',
})

export default function PassesAdmin() {
  const [passes, setPasses] = useState([])
  const [students, setStudents] = useState([])
  const [wallet, setWallet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [code, setCode] = useState('')

  useEffect(() => {
    ;(async () => {
      try {
        const [ps, ss] = await Promise.all([getDocs(collection(db, 'passes')), getDocs(collection(db, 'students'))])
        setPasses(ps.docs.map((d) => d.data()).sort((a, b) => (b.createdAtISO || '').localeCompare(a.createdAtISO || '')))
        setStudents(ss.docs.map((d) => ({ id: d.id, ...d.data() })).filter((s) => s.name).sort((a, b) => a.name.localeCompare(b.name)))
      } catch (e) {
        console.error(e)
        toast.error(e?.code === 'permission-denied' ? 'Sign in with the Firebase admin email to see passes.' : 'Could not load passes.')
      }
      setLoading(false)
    })()
    fetch('/api/pass/status').then((r) => r.json()).then(setWallet).catch(() => setWallet({ apple: false, google: false }))
  }, [])

  const cardOf = useMemo(() => Object.fromEntries(passes.filter((p) => p.kind === 'student').map((p) => [p.studentId, p])), [passes])
  const guests = passes.filter((p) => p.kind !== 'student')
  const without = students.filter((s) => !cardOf[s.id])

  const issue = async (list) => {
    setBusy(true)
    const made = []
    for (const s of list) {
      const p = studentPass(newCode(), s)
      try { await setDoc(doc(db, 'passes', p.code), p); made.push(p) } catch (e) { console.error(e); toast.error(`Could not issue ${s.name}'s card`) }
    }
    setPasses((prev) => [...made, ...prev])
    if (made.length) toast.success(made.length === 1 ? `Card issued to ${list[0].name}` : `${made.length} cards issued`)
    setBusy(false)
  }

  const open = (e) => {
    e.preventDefault()
    const c = code.replace(/\s/g, '').toUpperCase()
    if (!PASS_CODE.test(c)) return toast.error('A pass code is 8 letters and numbers, like 2YG2 BDME')
    window.open(`${PASS_PATH}/${c}`, '_blank', 'noopener')
  }

  if (loading) return <div className="py-12 text-center text-gray-500">Loading passes...</div>

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>Vision Passes</h2>
        <p className="text-sm text-gray-400 mt-1">
          At the desk: scan a student&apos;s QR with this phone&apos;s camera. The pass opens with the desk buttons under it.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          ['Guest passes', guests.length],
          ['Redeemed', guests.filter((p) => p.redeemedAt).length],
          ['Member cards', passes.length - guests.length],
          ['Students without one', without.length],
        ].map(([k, v]) => (
          <div key={k} className="glass-card rounded-2xl p-4">
            <div className="text-3xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>{v}</div>
            <div className="text-xs text-gray-400 mt-1">{k}</div>
          </div>
        ))}
      </div>

      <form onSubmit={open} className="glass-card rounded-2xl p-4 flex flex-wrap gap-2 items-center">
        <label htmlFor="pass-code" className="text-sm text-gray-300 mr-1">Open a pass by code</label>
        <input
          id="pass-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="2YG2 BDME"
          autoCapitalize="characters"
          className="flex-1 min-w-[10rem] rounded-xl px-3 py-2.5 text-white"
          style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.12)', fontSize: 16, letterSpacing: '0.12em' }}
        />
        <button className="text-sm px-4 py-2.5 rounded-xl font-semibold" style={{ background: 'var(--accent)', color: 'var(--ink)' }}>Open</button>
      </form>

      {wallet && (
        <div className="glass-card rounded-2xl p-4 text-sm text-gray-300 space-y-1">
          <div className="font-semibold text-white">Phone wallets</div>
          <div>Apple Wallet: {wallet.apple ? '✅ on' : '⏸ off: needs the Apple Developer keys in Vercel'}</div>
          <div>Google Wallet: {wallet.google ? '✅ on' : '⏸ off: needs the Google Wallet issuer keys in Vercel'}</div>
          <div className="text-xs text-gray-500">Passes work without them: the link, the QR and the live stamp. The wallets add the lock-screen card at the door and the live points.</div>
        </div>
      )}

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>Enrolled students ({students.length})</h3>
          {without.length > 0 && (
            <button disabled={busy} onClick={() => issue(without)} className="text-xs px-3 py-2 rounded-lg font-semibold disabled:opacity-50" style={chip(true)}>
              🎟️ Issue cards to all {without.length} without one
            </button>
          )}
        </div>
        {students.length === 0 && <div className="text-gray-500 text-sm">No students in the app yet.</div>}
        {students.map((s) => {
          const p = cardOf[s.id]
          return (
            <div key={s.id} className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[12rem]">
                <div className="font-semibold text-white">{s.name}</div>
                <div className="text-xs text-gray-400">{[s.batch || s.classGroup, s.board, s.rollNo && `Roll ${s.rollNo}`].filter(Boolean).join(' · ')}</div>
              </div>
              {p ? (
                <>
                  <span className="text-xs px-3 py-1.5 rounded-lg" style={chip(true)}>{tierOf(p.points).tier.name} · {p.points} pts{p.est ? ` · est ${p.est}%` : ''}</span>
                  <a href={`${PASS_PATH}/${p.code}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={chip(false)}>Open card · {fmtCode(p.code)}</a>
                  <a href={sendCard(s, p)} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.35)', color: '#25D366' }}>💬 Send on WhatsApp</a>
                </>
              ) : (
                <button disabled={busy} onClick={() => issue([s])} className="text-xs px-3 py-1.5 rounded-lg font-semibold disabled:opacity-50" style={chip(true)}>🎟️ Issue Vision Pass</button>
              )}
            </div>
          )
        })}
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>Guest passes from bookings ({guests.length})</h3>
        {guests.length === 0 && <div className="text-gray-500 text-sm">None yet. Every demo class booked on the website makes one.</div>}
        {guests.map((p) => (
          <div key={p.code} className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[12rem]">
              <div className="font-semibold text-white">{p.first} <span className="text-gray-500 font-normal text-xs ml-1">{fmtCode(p.code)}</span></div>
              <div className="text-xs text-gray-400">{[p.course, p.when].filter(Boolean).join(' · ')}</div>
            </div>
            <span className="text-xs px-3 py-1.5 rounded-lg" style={chip(!!p.redeemedAt)}>{p.redeemedAt ? `Redeemed ${new Date(p.redeemedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}` : 'Not yet redeemed'}</span>
            <a href={`${PASS_PATH}/${p.code}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={chip(false)}>Open · stamp</a>
          </div>
        ))}
      </section>
    </div>
  )
}
