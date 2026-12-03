'use client'

import { useEffect, useRef, useState } from 'react'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { PASS_CODE, clock, fmtCode, redeem } from '@/lib/pass'
import { scanDoor } from '@/components/pass/door'

/* ─── THE DOOR SCANNER (admin) ───
   Point the phone at any Vision Pass:
     · an enrolled student's card → IN, and on the next scan OUT, into the
       student's attendance (components/pass/door.js), which the parent
       sees in the portal and the app
     · a demo-class ticket → stamped redeemed; a crash-course seat → joined
   The camera reads QR codes with the browser's own BarcodeDetector (Chrome
   on Android, Edge, Samsung Internet). Where there is none (Safari on
   iPhone), the code can be typed, or the phone's camera opens the pass with
   its desk buttons. */

const codeIn = (text) => {
  const m = String(text || '').toUpperCase().match(/PASS\/([A-HJ-NP-Z2-9]{8})/) || String(text || '').toUpperCase().replace(/\s/g, '').match(/^([A-HJ-NP-Z2-9]{8})$/)
  return m ? m[1] : ''
}

export default function DoorScanner({ names, onScan }) {
  const video = useRef(null)
  const stream = useRef(null)
  const last = useRef({ code: '', at: 0 })
  const busyRef = useRef(false)
  const handleRef = useRef(null)          // the camera loop always calls the current handler (fresh names, fresh state)
  const [on, setOn] = useState(false)
  const [can, setCan] = useState(true)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [typed, setTyped] = useState('')

  useEffect(() => { setCan(typeof window !== 'undefined' && 'BarcodeDetector' in window) }, [])
  useEffect(() => () => stream.current?.getTracks().forEach((t) => t.stop()), [])

  const handle = async (code) => {
    if (!PASS_CODE.test(code) || busyRef.current) return
    if (last.current.code === code && Date.now() - last.current.at < 4000) return   // the same card held in front of the lens
    last.current = { code, at: Date.now() }
    busyRef.current = true
    setBusy(true)
    try {
      const s = await getDoc(doc(db, 'passes', code))
      if (!s.exists()) return setResult({ tone: 'bad', big: 'NOT FOUND', line: `No pass ${fmtCode(code)}` })
      const p = s.data()
      if (p.kind === 'student') {
        if (!p.studentId) return setResult({ tone: 'bad', big: 'NO RECORD', line: `${p.first}'s card is not linked to an enrolled student` })
        const r = await scanDoor(p.studentId)
        const who = names[p.studentId] || p.first
        setResult({
          in: { tone: 'in', big: 'IN', line: `${who} · ${clock(r.today.inAt)}` },
          out: { tone: 'out', big: 'OUT', line: `${who} · ${clock(r.today.outAt)}` },
          done: { tone: 'quiet', big: 'GONE HOME', line: `${who} already left today` },
          again: { tone: 'quiet', big: 'ALREADY IN', line: `${who} scanned in a moment ago` },
        }[r.dir])
      } else if (p.redeemedAt) {
        setResult({ tone: 'quiet', big: p.kind === 'crash' ? 'ALREADY JOINED' : 'ALREADY USED', line: `${p.first} · ${fmtCode(code)}` })
      } else {
        await updateDoc(doc(db, 'passes', code), redeem(p))
        fetch(`/api/pass/${code}/sync`, { method: 'POST' }).catch(() => {})
        setResult({ tone: 'in', big: p.kind === 'crash' ? 'JOINED' : 'WELCOME', line: `${p.first} · ${p.kind === 'crash' ? 'Board Crash Course' : 'free demo class'}` })
      }
      try { navigator.vibrate?.([40, 30, 40]) } catch {}
      onScan?.()
    } catch (e) {
      console.error(e)
      setResult({ tone: 'bad', big: 'NOT SAVED', line: e?.code === 'permission-denied' ? 'Sign in with the admin email first' : 'Check the internet and scan again' })
    } finally {
      busyRef.current = false
      setBusy(false)
    }
  }
  handleRef.current = handle

  const start = async () => {
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      video.current.srcObject = stream.current
      await video.current.play()
      setOn(true)
      const det = new window.BarcodeDetector({ formats: ['qr_code'] })
      const tick = async () => {
        if (!stream.current?.active) return
        try {
          const found = await det.detect(video.current)
          if (found[0]) await handleRef.current(codeIn(found[0].rawValue))
        } catch {}
        setTimeout(tick, 220)
      }
      tick()
    } catch (e) {
      console.error(e)
      setResult({ tone: 'bad', big: 'NO CAMERA', line: 'Allow the camera for this site, or type the code below' })
    }
  }
  const stop = () => {
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    setOn(false)
  }

  return (
    <section className="glass-card rounded-2xl p-4 space-y-3" aria-label="Door scanner">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-semibold text-white">Door scanner</div>
          <div className="text-xs text-gray-400">Students: in, then out. Demo tickets: redeemed. Crash seats: joined.</div>
        </div>
        {can && (
          <button type="button" onClick={on ? stop : start} className="text-sm px-4 py-2.5 rounded-xl font-semibold" style={{ background: on ? 'rgba(255,255,255,0.08)' : 'var(--accent)', color: on ? 'var(--bone)' : 'var(--ink)' }}>
            {on ? 'Stop camera' : 'Start scanning'}
          </button>
        )}
      </div>
      <video ref={video} playsInline muted className="w-full rounded-xl" style={{ display: on ? 'block' : 'none', maxHeight: 360, objectFit: 'cover', background: '#000' }} />
      {!can && (
        <p className="text-xs text-gray-400">
          This browser cannot read QR codes itself. Type the code, or open the phone&apos;s camera on the ticket: the pass opens with the desk buttons.
        </p>
      )}
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); handle(codeIn(typed)); setTyped('') }}>
        <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Or type the code: 2YG2 BDME" autoCapitalize="characters"
          className="flex-1 min-w-0 rounded-xl px-3 py-2.5 text-white" style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.12)', fontSize: 16, letterSpacing: '0.1em' }} />
        <button className="text-sm px-4 py-2.5 rounded-xl font-semibold" style={{ background: 'rgba(var(--accent-rgb),0.15)', color: 'var(--accent)', border: '1px solid rgba(var(--accent-rgb),0.4)' }} disabled={busy}>Mark</button>
      </form>
      {result && (
        <div role="status" className="rounded-2xl p-4 text-center" style={{
          background: { in: 'rgba(61,220,132,0.14)', out: 'rgba(var(--accent-rgb),0.14)', quiet: 'rgba(255,255,255,0.05)', bad: 'rgba(224,92,66,0.14)' }[result.tone],
          border: `1px solid ${{ in: 'rgba(61,220,132,0.5)', out: 'rgba(var(--accent-rgb),0.5)', quiet: 'rgba(255,255,255,0.12)', bad: 'rgba(224,92,66,0.5)' }[result.tone]}`,
        }}>
          <div className="text-4xl font-bold tracking-widest" style={{ fontFamily: 'var(--font-engrave)', color: { in: '#7CF0AE', out: 'var(--accent-light)', quiet: 'var(--bone)', bad: '#F2A097' }[result.tone] }}>{result.big}</div>
          <div className="text-sm text-gray-300 mt-1">{result.line}</div>
        </div>
      )}
    </section>
  )
}
