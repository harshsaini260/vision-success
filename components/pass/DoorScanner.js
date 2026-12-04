'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import jsQR from 'jsqr'
import toast from 'react-hot-toast'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { EARN, PASS_CODE, REMARK_MOODS, clock, doorDuration, fmtCode, redeem } from '@/lib/pass'
import { saveDoorRemark, scanDoor, syncDoorPasses } from '@/components/pass/door'
import { awardStudentPoints, dailyReportWaHref } from '@/components/pass/passAdminUtils'
import { sfxChime, sfxNope, sfxPop } from '@/lib/sfx'

/* ─── THE UNIVERSAL DOOR SCANNER (admin) ───
   Works on every phone and laptop browser: uses native BarcodeDetector
   where present, and jsQR canvas decoding on iOS Safari, Firefox & desktop.
   Also supports snapping/uploading a QR photo if camera access is blocked.
   Handles Student passes (IN -> OUT + daily teacher comment + WhatsApp),
   Parent passes (resolves linked student), Demo passes & Crash seats. */

const codeIn = (text) => {
  const s = String(text || '').toUpperCase().trim()
  const urlMatch = s.match(/PASS\/([A-HJ-NP-Z2-9]{8})/)
  if (urlMatch) return urlMatch[1]
  const rawMatch = s.replace(/\s+/g, '').match(/^([A-HJ-NP-Z2-9]{8})$/)
  return rawMatch ? rawMatch[1] : ''
}

export default function DoorScanner({ names = {}, students = [], passes = [], externalScan = null, onScan, onPassesUpdate }) {
  const video = useRef(null)
  const canvas = useRef(null)
  const stream = useRef(null)
  const timerRef = useRef(null)
  const last = useRef({ code: '', at: 0 })
  const busyRef = useRef(false)
  const handleRef = useRef(null)
  const scanRef = useRef(null)

  const [on, setOn] = useState(false)
  const [facing, setFacing] = useState('environment')
  const [hasTorch, setHasTorch] = useState(false)
  const [torchOn, setTorchOn] = useState(false)
  const [sound, setSound] = useState(true)
  const [autoPts, setAutoPts] = useState(true)
  const [camSupported, setCamSupported] = useState(true)
  const [camStarting, setCamStarting] = useState(false)
  const [busy, setBusy] = useState(false)
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState(null)

  // Daily check-out remark composer state
  const [lastTopic, setLastTopic] = useState('')
  const [topic, setTopic] = useState('')
  const [mood, setMood] = useState('')
  const [note, setNote] = useState('')
  const [pinNote, setPinNote] = useState(true)
  const [remarkSaved, setRemarkSaved] = useState(false)
  const [showComposer, setShowComposer] = useState(false)
  const [showExtras, setShowExtras] = useState(false)

  useEffect(() => {
    setCamSupported(typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia)
  }, [])

  const stop = useCallback(() => {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null }
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    setTorchOn(false)
    setHasTorch(false)
    setOn(false)
  }, [])

  useEffect(() => () => stop(), [stop])

  const studentMap = useRef({})
  useEffect(() => {
    studentMap.current = Object.fromEntries((students || []).map((s) => [s.id, s]))
  }, [students])

  const seedComposer = (today = {}, forceOpen = false) => {
    setTopic(today.topic || lastTopic || '')
    setMood(today.mood || '')
    setNote(today.note || '')
    setRemarkSaved(false)
    setShowComposer(forceOpen)
    setShowExtras(false)
  }

  const handle = async (code, opts = {}) => {
    if (!PASS_CODE.test(code) || busyRef.current) return
    if (!opts.bypassCooldown && last.current.code === code && Date.now() - last.current.at < 3500) return
    last.current = { code, at: Date.now() }
    busyRef.current = true
    setBusy(true)

    try {
      const snap = await getDoc(doc(db, 'passes', code))
      if (!snap.exists()) {
        if (sound) sfxNope()
        setResult({ tone: 'bad', big: 'NOT FOUND', line: `No pass ${fmtCode(code)}` })
        setShowComposer(false)
        return
      }
      const p = snap.data()

      if (p.kind === 'student' || p.kind === 'parent') {
        if (!p.studentId) {
          if (sound) sfxNope()
          setResult({ tone: 'bad', big: 'NO RECORD', line: `${p.first}'s card is not linked to an enrolled student` })
          setShowComposer(false)
          return
        }
        const stu = studentMap.current[p.studentId] || { id: p.studentId, name: names[p.studentId] || p.guardianOf || p.first }
        const r = await scanDoor(p.studentId, { forceOut: !!opts.forceOut })
        const who = stu.name || names[p.studentId] || p.first
        const first = String(who).split(' ')[0]

        if (r.dir === 'in') {
          if (sound) sfxChime()
          let awarded = false
          if (autoPts) {
            const showItem = EARN.find((x) => x.k === 'show')
            const updated = await awardStudentPoints(p.studentId, passes, showItem).catch(() => [])
            if (updated.length) { awarded = true; onPassesUpdate?.(updated) }
          }
          await syncDoorPasses(p.studentId, passes, 'in', r.today)
          setResult({
            tone: 'in',
            big: 'CHECKED IN',
            line: `${who} · ${clock(r.today.inAt)}${awarded ? ' · +10 pts' : ''}${p.kind === 'parent' ? ' (via Guardian Pass)' : ''}`,
            student: stu,
            docId: r.docId,
            today: r.today,
            dir: 'in',
            code,
          })
          seedComposer(r.today, !!opts.openNote)
        } else if (r.dir === 'out') {
          if (sound) sfxPop()
          await syncDoorPasses(p.studentId, passes, 'out', r.today)
          const dur = doorDuration(r.today.inAt, r.today.outAt, r.today.inTime, r.today.outTime)
          setResult({
            tone: 'out',
            big: 'CHECKED OUT',
            line: `${who} · In ${r.today.inAt ? clock(r.today.inAt) : r.today.inTime} → Out ${clock(r.today.outAt)}${dur ? ` (${dur})` : ''}`,
            student: stu,
            docId: r.docId,
            today: r.today,
            dir: 'out',
          })
          seedComposer(r.today, true)
        } else if (r.dir === 'done') {
          if (sound) sfxPop()
          const dur = doorDuration(r.today.inAt, r.today.outAt, r.today.inTime, r.today.outTime)
          setResult({
            tone: 'quiet',
            big: 'GONE HOME',
            line: `${who} · In ${r.today.inAt ? clock(r.today.inAt) : r.today.inTime} → Out ${r.today.outAt ? clock(r.today.outAt) : r.today.outTime}${dur ? ` (${dur})` : ''}`,
            student: stu,
            docId: r.docId,
            today: r.today,
            dir: 'done',
          })
          seedComposer(r.today, true)
        } else {
          if (sound) sfxPop()
          setResult({
            tone: 'quiet',
            big: 'ALREADY IN',
            line: `${who} scanned in at ${r.today.inAt ? clock(r.today.inAt) : r.today.inTime}. Tap below to mark out or add a note.`,
            student: stu,
            docId: r.docId,
            today: r.today,
            dir: 'again',
            code,
          })
          seedComposer(r.today, !!opts.openNote)
        }
      } else if (p.redeemedAt) {
        if (sound) sfxPop()
        setResult({ tone: 'quiet', big: p.kind === 'crash' ? 'ALREADY JOINED' : 'ALREADY USED', line: `${p.first} · ${fmtCode(code)}` })
        setShowComposer(false)
      } else {
        await updateDoc(doc(db, 'passes', code), redeem(p))
        fetch(`/api/pass/${code}/sync`, { method: 'POST' }).catch(() => {})
        if (sound) sfxChime()
        setResult({ tone: 'in', big: p.kind === 'crash' ? 'JOINED' : 'WELCOME', line: `${p.first} · ${p.kind === 'crash' ? 'Board Crash Course' : 'free demo class'}` })
        setShowComposer(false)
      }

      try { navigator.vibrate?.([40, 25, 40]) } catch {}
      onScan?.()
    } catch (e) {
      console.error(e)
      if (sound) sfxNope()
      setResult({
        tone: 'bad',
        big: 'NOT SAVED',
        line: e?.code === 'permission-denied' ? 'Sign in with the Firebase admin email first' : 'Check the internet and scan again',
      })
      setShowComposer(false)
    } finally {
      busyRef.current = false
      setBusy(false)
    }
  }
  handleRef.current = handle

  // Allow clicking "Scan / Check Out / Comment" directly on any student in PassesAdmin
  useEffect(() => {
    if (!externalScan?.seq || !externalScan.code) return
    handle(externalScan.code, { forceOut: !!externalScan.forceOut, openNote: !!externalScan.openNote, bypassCooldown: true })
    scanRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [externalScan?.seq])

  const start = async (nextFacing = facing) => {
    stop()
    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setResult({ tone: 'bad', big: 'HTTPS NEEDED', line: 'Live camera requires HTTPS. Open visionsuccessuna.com or tap "Scan photo".' })
      return
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setResult({ tone: 'bad', big: 'NO CAMERA API', line: 'This webview does not expose camera access. Tap "Scan photo" instead.' })
      return
    }
    setCamStarting(true)
    try {
      let s = null
      const attempts = [
        { video: { facingMode: { ideal: nextFacing }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
        { video: { facingMode: nextFacing }, audio: false },
        { video: true, audio: false },
      ]
      let lastErr = null
      for (const constraints of attempts) {
        try {
          s = await navigator.mediaDevices.getUserMedia(constraints)
          break
        } catch (err) {
          lastErr = err
          if (err?.name === 'NotAllowedError' || err?.name === 'SecurityError') throw err
        }
      }
      if (!s) throw lastErr || new Error('Could not acquire camera stream')

      stream.current = s
      const vid = video.current
      if (!vid) {
        setOn(true)
        throw new Error('Video element unavailable')
      }
      vid.setAttribute('playsinline', 'true')
      vid.setAttribute('webkit-playsinline', 'true')
      vid.muted = true
      vid.srcObject = s
      setOn(true)
      try {
        await vid.play()
      } catch {
        await new Promise((res) => {
          vid.onloadedmetadata = () => vid.play().then(res).catch(res)
          setTimeout(res, 1200)
        })
      }

      const track = s.getVideoTracks?.()[0]
      if (track?.getCapabilities?.()?.torch) setHasTorch(true)

      const det = 'BarcodeDetector' in window ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null
      const ctx = canvas.current?.getContext('2d', { willReadFrequently: true })

      const tick = async () => {
        if (!stream.current?.active || !video.current) return
        let raw = ''
        if (det) {
          try {
            const found = await det.detect(video.current)
            if (found?.[0]?.rawValue) raw = found[0].rawValue
          } catch {}
        }
        if (!raw && ctx && video.current.readyState >= 2 && video.current.videoWidth > 0) {
          const vw = video.current.videoWidth, vh = video.current.videoHeight
          const scale = Math.min(1, 640 / Math.max(vw, vh))
          const w = Math.max(1, Math.round(vw * scale)), h = Math.max(1, Math.round(vh * scale))
          if (canvas.current.width !== w) canvas.current.width = w
          if (canvas.current.height !== h) canvas.current.height = h
          ctx.drawImage(video.current, 0, 0, w, h)
          const img = ctx.getImageData(0, 0, w, h)
          const qr = jsQR(img.data, w, h, { inversionAttempts: 'dontInvert' })
          if (qr?.data) raw = qr.data
        }
        const parsed = codeIn(raw)
        if (parsed) await handleRef.current(parsed)
        timerRef.current = setTimeout(tick, 170)
      }
      tick()
    } catch (e) {
      console.error(e)
      stop()
      const msg = e?.name === 'NotAllowedError'
        ? 'Camera permission denied — allow camera access in Safari/Chrome settings, or tap "Scan photo".'
        : e?.name === 'NotFoundError'
          ? 'No camera found on this device — tap "Scan photo" or enter pass code.'
          : `Could not open camera (${e?.message || e?.name || 'error'}) — tap "Scan photo" or type the code below.`
      setResult({ tone: 'bad', big: 'NO CAMERA', line: msg })
    } finally {
      setCamStarting(false)
    }
  }

  const toggleTorch = async () => {
    const track = stream.current?.getVideoTracks?.()[0]
    if (!track) return
    try {
      const next = !torchOn
      await track.applyConstraints({ advanced: [{ torch: next }] })
      setTorchOn(next)
    } catch { toast.error('Torch not available on this lens') }
  }

  const flipCamera = () => {
    const next = facing === 'environment' ? 'user' : 'environment'
    setFacing(next)
    if (on) start(next)
  }

  const scanPhoto = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const bmp = await createImageBitmap(file)
      const c = document.createElement('canvas')
      const scale = Math.min(1, 1000 / Math.max(bmp.width, bmp.height))
      c.width = Math.round(bmp.width * scale)
      c.height = Math.round(bmp.height * scale)
      const ctx = c.getContext('2d')
      ctx.drawImage(bmp, 0, 0, c.width, c.height)
      const img = ctx.getImageData(0, 0, c.width, c.height)
      const qr = jsQR(img.data, c.width, c.height, { inversionAttempts: 'attemptBoth' })
      const cCode = codeIn(qr?.data)
      if (!cCode) return toast.error('Could not find a Vision Pass QR in that image')
      await handle(cCode, { bypassCooldown: true })
    } catch {
      toast.error('Could not read image')
    }
  }

  const saveComment = async (e, overrideMood = undefined) => {
    e?.preventDefault()
    if (!result?.student?.id) return
    const nextMood = overrideMood !== undefined ? overrideMood : mood
    setBusy(true)
    try {
      const saved = await saveDoorRemark(result.student.id, {
        docId: result.docId,
        topic,
        mood: nextMood,
        note,
        pinTeacherNote: pinNote,
      })
      if (topic.trim()) setLastTopic(topic.trim())
      await syncDoorPasses(result.student.id, passes, result.dir, result.today, saved.mood || saved.topic || '')
      setResult((prev) => prev ? ({
        ...prev,
        docId: saved.docId || prev.docId,
        today: { ...prev.today, topic: saved.topic, mood: saved.mood, note: saved.note },
      }) : prev)
      setRemarkSaved(true)
      if (sound) sfxChime()
      toast.success(overrideMood !== undefined ? `${result.student.name.split(' ')[0]} · ${nextMood || 'Cleared'} ✓` : `Daily comment saved ✓`)
      onScan?.()
    } catch (err) {
      console.error(err)
      toast.error('Could not save remark — check admin login')
    } finally {
      setBusy(false)
    }
  }

  const quickChipTap = (label) => {
    const nextMood = mood === label ? '' : label
    setMood(nextMood)
    setRemarkSaved(false)
    saveComment(null, nextMood)
  }

  const grantBonus = async (item) => {
    if (!result?.student?.id || busy) return
    setBusy(true)
    try {
      const updated = await awardStudentPoints(result.student.id, passes, item)
      if (!updated.length) {
        toast.error('Student has no Vision Pass issued yet')
      } else {
        onPassesUpdate?.(updated)
        if (sound) sfxChime()
        toast.success(`+${item.pts} pts (${item.label}) awarded to ${result.student.name}`)
      }
    } catch {
      toast.error('Could not award points')
    } finally {
      setBusy(false)
    }
  }

  const palette = {
    in:    { bg: 'rgba(61,220,132,0.11)',  bd: 'rgba(61,220,132,0.45)',  fg: '#7CF0AE' },
    out:   { bg: 'rgba(var(--accent-rgb),0.12)', bd: 'rgba(var(--accent-rgb),0.5)', fg: 'var(--accent-light)' },
    quiet: { bg: 'rgba(226,236,248,0.05)', bd: 'rgba(226,236,248,0.18)', fg: 'var(--bone)' },
    bad:   { bg: 'rgba(224,92,66,0.12)',   bd: 'rgba(224,92,66,0.48)',  fg: '#FCA5A5' },
  }

  return (
    <section ref={scanRef} className="glass-card rounded-2xl p-4 sm:p-5 space-y-3.5 min-w-0" aria-label="Door scanner">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full shrink-0 ${on ? 'bg-emerald-400 animate-pulse' : 'bg-[var(--accent)]'}`} />
            <h3 className="font-semibold text-white text-base sm:text-lg" style={{ fontFamily: 'var(--font-display)' }}>
              Built-in QR Door Scanner
            </h3>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            Works on iPhone Safari, Android &amp; webcam. Scans Student &amp; Parent QRs: IN → OUT + daily comment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {camSupported && (
            <button
              type="button"
              disabled={camStarting}
              onClick={on ? stop : () => start(facing)}
              className="text-xs sm:text-sm px-3.5 py-2.5 rounded-xl font-semibold transition-all disabled:opacity-60"
              style={{
                background: on ? 'rgba(255,255,255,0.08)' : 'linear-gradient(155deg, var(--accent-light), var(--accent))',
                color: on ? 'var(--bone)' : '#07101F',
                border: on ? '1px solid rgba(255,255,255,0.16)' : 'none',
              }}
            >
              {camStarting ? 'Opening camera…' : on ? '⏹ Stop camera' : '📷 Start scanner'}
            </button>
          )}

          <label
            className="text-xs px-3 py-2.5 rounded-xl font-semibold cursor-pointer inline-flex items-center gap-1.5"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(226,236,248,0.14)', color: 'var(--bone)' }}
          >
            🖼 Scan photo
            <input type="file" accept="image/*" capture="environment" onChange={scanPhoto} className="hidden" />
          </label>
        </div>
      </div>

      {/* Scanner quick settings */}
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        <button
          type="button"
          onClick={() => setAutoPts((v) => !v)}
          className="px-2.5 py-1 rounded-lg transition-colors"
          style={{
            background: autoPts ? 'rgba(61,220,132,0.12)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${autoPts ? 'rgba(61,220,132,0.4)' : 'rgba(255,255,255,0.1)'}`,
            color: autoPts ? '#7CF0AE' : 'rgba(226,236,248,0.6)',
          }}
        >
          {autoPts ? '✓ Auto +10 pts on IN' : 'Auto +10 pts: off'}
        </button>
        <button
          type="button"
          onClick={() => setSound((v) => !v)}
          className="px-2.5 py-1 rounded-lg transition-colors"
          style={{
            background: sound ? 'rgba(var(--accent-rgb),0.12)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${sound ? 'rgba(var(--accent-rgb),0.38)' : 'rgba(255,255,255,0.1)'}`,
            color: sound ? 'var(--accent-light)' : 'rgba(226,236,248,0.6)',
          }}
        >
          {sound ? '🔊 Chime on' : '🔇 Muted'}
        </button>
      </div>

      {/* Hidden processing canvas */}
      <canvas ref={canvas} className="hidden" aria-hidden />

      {/* Camera HUD Viewfinder — video stays mounted so video.current exists before stream starts */}
      <div className={on ? 'relative w-full overflow-hidden rounded-2xl bg-black border border-[rgba(var(--accent-rgb),0.4)]' : 'hidden'}>
        <video ref={video} playsInline muted autoPlay className="w-full max-h-[340px] object-cover block" />
        {/* Aiming reticle overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56">
            <span className="absolute top-0 left-0 w-7 h-7 border-t-[3px] border-l-[3px] border-[var(--accent-light)] rounded-tl-lg" />
            <span className="absolute top-0 right-0 w-7 h-7 border-t-[3px] border-r-[3px] border-[var(--accent-light)] rounded-tr-lg" />
            <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[3px] border-l-[3px] border-[var(--accent-light)] rounded-bl-lg" />
            <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[3px] border-r-[3px] border-[var(--accent-light)] rounded-br-lg" />
            <div
              className="absolute inset-x-2 h-[2px] animate-pulse"
              style={{ top: '50%', background: 'linear-gradient(90deg, transparent, var(--accent-light), transparent)', boxShadow: '0 0 12px var(--accent)' }}
            />
          </div>
        </div>
        {/* Lens controls */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/70 text-gray-200 border border-white/10">
            Hold Vision Pass QR inside frame
          </span>
          <div className="flex gap-1.5">
            {hasTorch && (
              <button
                type="button"
                onClick={toggleTorch}
                className="text-xs px-2.5 py-1.5 rounded-lg font-semibold bg-black/75 text-white border border-white/20"
              >
                {torchOn ? '🔦 On' : '🔦 Light'}
              </button>
            )}
            <button
              type="button"
              onClick={flipCamera}
              className="text-xs px-2.5 py-1.5 rounded-lg font-semibold bg-black/75 text-white border border-white/20"
            >
              ↺ Flip
            </button>
          </div>
        </div>
      </div>

      {/* Manual pass code fallback — mobile overflow safe */}
      <form
        className="flex flex-col sm:flex-row gap-2 w-full min-w-0"
        onSubmit={(e) => {
          e.preventDefault()
          const c = codeIn(typed)
          if (!c) return toast.error('Enter a valid 8-character pass code')
          handle(c, { bypassCooldown: true })
          setTyped('')
        }}
      >
        <input
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="Code e.g. 2YG2 BDME"
          autoCapitalize="characters"
          className="flex-1 min-w-0 rounded-xl px-3.5 py-2.5 text-white placeholder:text-gray-400"
          style={{
            background: 'rgba(6,14,27,0.65)',
            border: '1px solid rgba(226,236,248,0.16)',
            fontSize: 16,
            letterSpacing: '0.08em',
          }}
        />
        <button
          className="text-sm px-5 py-2.5 rounded-xl font-semibold shrink-0 disabled:opacity-50"
          style={{
            background: 'rgba(var(--accent-rgb),0.18)',
            color: 'var(--accent-light)',
            border: '1px solid rgba(var(--accent-rgb),0.48)',
          }}
          disabled={busy}
        >
          {busy ? 'Marking…' : 'Mark Door'}
        </button>
      </form>

      {/* Active Scan Result + Daily Checkout Comment Panel */}
      {result && (
        <div
          role="status"
          className="rounded-2xl p-4 space-y-3 transition-all"
          style={{
            background: palette[result.tone]?.bg,
            border: `1px solid ${palette[result.tone]?.bd}`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div
                className="text-2xl sm:text-3xl font-bold tracking-wider"
                style={{ fontFamily: 'var(--font-engrave)', color: palette[result.tone]?.fg }}
              >
                {result.big}
              </div>
              <div className="text-sm text-gray-200 mt-0.5 break-words">{result.line}</div>
            </div>

            {result.student && (
              <div className="flex flex-wrap items-center gap-1.5">
                {(result.dir === 'in' || result.dir === 'again') && result.code && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handle(result.code, { forceOut: true, bypassCooldown: true })}
                    className="text-xs px-3 py-1.5 rounded-lg font-semibold"
                    style={{ background: 'rgba(var(--accent-rgb),0.2)', color: 'var(--accent-light)', border: '1px solid rgba(var(--accent-rgb),0.45)' }}
                  >
                    Mark OUT now
                  </button>
                )}
                {result.dir === 'in' && !showComposer && (
                  <button
                    type="button"
                    onClick={() => setShowComposer(true)}
                    className="text-xs px-3 py-1.5 rounded-lg font-semibold bg-white/10 text-white border border-white/15"
                  >
                    ✍ Add note
                  </button>
                )}
              </div>
            )}
          </div>

          {result.student && showComposer && (
            <form
              onSubmit={(e) => saveComment(e)}
              className="pt-3 border-t border-white/10 space-y-2.5 text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-light)]">
                  Tap mood (auto-saves) or write a quick comment:
                </div>
                {remarkSaved && <span className="text-xs text-emerald-300 font-semibold">✓ Saved to Portal</span>}
              </div>

              {/* 1-Tap Auto-Save Performance Chips */}
              <div className="flex flex-wrap gap-1.5">
                {REMARK_MOODS.map((m) => {
                  const active = mood === m.label
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={busy}
                      onClick={() => quickChipTap(m.label)}
                      className="text-xs px-2.5 py-1.5 rounded-lg transition-all disabled:opacity-50"
                      style={{
                        background: active ? 'rgba(var(--accent-rgb),0.26)' : 'rgba(6,14,27,0.55)',
                        border: `1px solid ${active ? 'var(--accent)' : 'rgba(226,236,248,0.14)'}`,
                        color: active ? 'var(--accent-light)' : 'var(--bone-dim)',
                      }}
                    >
                      {m.emoji} {m.label}
                    </button>
                  )
                })}
              </div>

              {/* Single-line instant comment bar (Enter / Go saves in 1 second) */}
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  enterKeyHint="send"
                  value={note}
                  onChange={(e) => { setNote(e.target.value); setRemarkSaved(false) }}
                  placeholder={`Quick comment on ${String(result.student.name || '').split(' ')[0]} (press Enter to save)…`}
                  className="flex-1 min-w-0 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-gray-400"
                  style={{ background: 'rgba(6,14,27,0.78)', border: '1px solid rgba(226,236,248,0.18)', fontSize: 15 }}
                />
                <div className="flex gap-2 shrink-0">
                  <button
                    type="submit"
                    disabled={busy}
                    className="flex-1 sm:flex-none text-xs sm:text-sm px-4 py-2.5 rounded-xl font-semibold disabled:opacity-50"
                    style={{
                      background: 'linear-gradient(155deg, var(--accent-light), var(--accent))',
                      color: '#07101F',
                    }}
                  >
                    {busy ? 'Saving…' : '💾 Save'}
                  </button>
                  <a
                    href={dailyReportWaHref(result.student, result.today, { topic, mood, note })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm px-3 py-2.5 rounded-xl font-semibold inline-flex items-center justify-center gap-1"
                    style={{
                      background: 'rgba(37,211,102,0.14)',
                      border: '1px solid rgba(37,211,102,0.42)',
                      color: '#4ADE80',
                    }}
                    title="Send summary to parent on WhatsApp"
                  >
                    💬 Parent
                  </a>
                </div>
              </div>

              {/* Compact Topic & Bonus Points Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setShowExtras((v) => !v)}
                  className="text-[11px] font-semibold text-gray-300 underline underline-offset-4 hover:text-[var(--accent-light)]"
                >
                  {showExtras ? '▾ Hide topic & bonus points' : '+ Topic / Bonus points (+20, +50, +100)'}
                </button>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={pinNote}
                    onChange={(e) => setPinNote(e.target.checked)}
                    className="accent-[var(--accent)]"
                  />
                  Pin as Teacher Note
                </label>
              </div>

              {showExtras && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
                  <input
                    value={topic}
                    onChange={(e) => { setTopic(e.target.value); setRemarkSaved(false) }}
                    placeholder="Topic covered (e.g. Vectors & 3D)"
                    className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder:text-gray-500"
                    style={{ background: 'rgba(6,14,27,0.72)', border: '1px solid rgba(226,236,248,0.16)' }}
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {EARN.filter((x) => x.k !== 'show').map((x) => (
                      <button
                        key={x.k}
                        type="button"
                        disabled={busy}
                        onClick={() => grantBonus(x)}
                        className="text-xs px-2.5 py-2 rounded-lg font-semibold disabled:opacity-50"
                        style={{
                          background: 'rgba(var(--accent-rgb),0.14)',
                          border: '1px solid rgba(var(--accent-rgb),0.36)',
                          color: 'var(--accent-light)',
                        }}
                      >
                        +{x.pts} {x.label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      )}
    </section>
  )
}
