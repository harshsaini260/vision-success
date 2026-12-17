'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import jsQR from 'jsqr'
import toast from 'react-hot-toast'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { EARN, PASS_CODE, REMARK_MOODS, clock, doorDuration, fmtCode, redeem, tierOf } from '@/lib/pass'
import { CLASS_SUBJECTS, CLASS_TIME_SLOTS, saveDoorRemark, scanDoor, syncDoorPasses } from '@/components/pass/door'
import { awardStudentPoints, dailyReportWaHref, phoneOf } from '@/components/pass/passAdminUtils'
import { sfxChime, sfxNope, sfxPop } from '@/lib/sfx'

/* ─── THE UNIVERSAL DOOR SCANNER + J.A.R.V.I.S. DESK TELEMETRY HUD (admin) ───
   Works on every phone and laptop browser (native BarcodeDetector + jsQR +
   photo upload). Scanning a student or parent QR automatically pops up the
   J.A.R.V.I.S. Desk Telemetry HUD: full student vitals, 1-tap Check IN/OUT,
   1-10 daily performance rating, specific classes & timings attended,
   instant teacher remark, Wallet sync & Parent WhatsApp report. */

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

  // Daily checkout + Jarvis HUD telemetry state
  const [hudOpen, setHudOpen] = useState(false)
  const [lastTopic, setLastTopic] = useState('')
  const [topic, setTopic] = useState('')
  const [mood, setMood] = useState('')
  const [note, setNote] = useState('')
  const [rating, setRating] = useState(null)
  const [classesTaken, setClassesTaken] = useState([])
  const [draftSub, setDraftSub] = useState(CLASS_SUBJECTS[0])
  const [draftTime, setDraftTime] = useState(CLASS_TIME_SLOTS[2])
  const [pinNote, setPinNote] = useState(true)
  const [remarkSaved, setRemarkSaved] = useState(false)
  const [showComposer, setShowComposer] = useState(false)
  const [showExtras, setShowExtras] = useState(false)

  useEffect(() => {
    setCamSupported(typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia)
  }, [])

  useEffect(() => {
    if (!hudOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setHudOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [hudOpen])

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

  const passByStudent = (sid) => (passes || []).find((x) => x.studentId === sid && x.kind === 'student') || null

  const seedComposer = (today = {}, forceOpen = false) => {
    setTopic(today.topic || lastTopic || '')
    setMood(today.mood || '')
    setNote(today.note || '')
    setRating(Number.isFinite(Number(today.rating)) && today.rating != null ? Number(today.rating) : null)
    setClassesTaken(Array.isArray(today.classesTaken) ? today.classesTaken : [])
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
        setHudOpen(false)
        return
      }
      const p = snap.data()

      if (p.kind === 'student' || p.kind === 'parent') {
        if (!p.studentId) {
          if (sound) sfxNope()
          setResult({ tone: 'bad', big: 'NO RECORD', line: `${p.first}'s card is not linked to an enrolled student` })
          setShowComposer(false)
          setHudOpen(false)
          return
        }
        const stu = studentMap.current[p.studentId] || { id: p.studentId, name: names[p.studentId] || p.guardianOf || p.first }
        const r = await scanDoor(p.studentId, {
          forceIn: !!opts.forceIn,
          forceOut: !!opts.forceOut,
          inspectOnly: !!opts.inspectOnly,
        })
        const who = stu.name || names[p.studentId] || p.first
        const stuPass = passByStudent(p.studentId)

        if (r.dir === 'in') {
          if (sound) sfxChime()
          let awarded = false
          if (autoPts && !opts.forceIn) {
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
            pass: stuPass || p,
            docId: r.docId,
            today: r.today,
            dir: 'in',
            code,
          })
          seedComposer(r.today, true)
          setHudOpen(true)
        } else if (r.dir === 'out') {
          if (sound) sfxPop()
          await syncDoorPasses(p.studentId, passes, 'out', r.today)
          const dur = doorDuration(r.today.inAt, r.today.outAt, r.today.inTime, r.today.outTime)
          setResult({
            tone: 'out',
            big: 'CHECKED OUT',
            line: `${who} · In ${r.today.inAt ? clock(r.today.inAt) : r.today.inTime} → Out ${clock(r.today.outAt)}${dur ? ` (${dur})` : ''}`,
            student: stu,
            pass: stuPass || p,
            docId: r.docId,
            today: r.today,
            dir: 'out',
            code,
          })
          seedComposer(r.today, true)
          setHudOpen(true)
        } else if (r.dir === 'done') {
          if (sound) sfxPop()
          const dur = doorDuration(r.today.inAt, r.today.outAt, r.today.inTime, r.today.outTime)
          setResult({
            tone: 'quiet',
            big: 'GONE HOME',
            line: `${who} · In ${r.today.inAt ? clock(r.today.inAt) : r.today.inTime} → Out ${r.today.outAt ? clock(r.today.outAt) : r.today.outTime}${dur ? ` (${dur})` : ''}`,
            student: stu,
            pass: stuPass || p,
            docId: r.docId,
            today: r.today,
            dir: 'done',
            code,
          })
          seedComposer(r.today, true)
          setHudOpen(true)
        } else {
          if (sound) sfxPop()
          setResult({
            tone: 'quiet',
            big: r.dir === 'pending' ? 'NOT IN YET' : 'CURRENTLY IN',
            line: r.today?.inTime
              ? `${who} scanned in at ${r.today.inAt ? clock(r.today.inAt) : r.today.inTime}. Ready for Check-OUT or telemetry.`
              : `${who} has not scanned IN yet today. Mark IN or log today's classes below.`,
            student: stu,
            pass: stuPass || p,
            docId: r.docId,
            today: r.today,
            dir: r.dir,
            code,
          })
          seedComposer(r.today, true)
          setHudOpen(true)
        }
      } else if (p.redeemedAt) {
        if (sound) sfxPop()
        setResult({ tone: 'quiet', big: p.kind === 'crash' ? 'ALREADY JOINED' : 'ALREADY USED', line: `${p.first} · ${fmtCode(code)}` })
        setShowComposer(false)
        setHudOpen(false)
      } else {
        await updateDoc(doc(db, 'passes', code), redeem(p))
        fetch(`/api/pass/${code}/sync`, { method: 'POST' }).catch(() => {})
        if (sound) sfxChime()
        setResult({ tone: 'in', big: p.kind === 'crash' ? 'JOINED' : 'WELCOME', line: `${p.first} · ${p.kind === 'crash' ? 'Board Crash Course' : 'free demo class'}` })
        setShowComposer(false)
        setHudOpen(false)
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
    handle(externalScan.code, { forceOut: !!externalScan.forceOut, inspectOnly: !!externalScan.inspectOnly, openNote: !!externalScan.openNote, bypassCooldown: true })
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

  const saveComment = async (e, overrides = {}) => {
    e?.preventDefault()
    if (!result?.student?.id) return
    const nextMood = overrides.mood !== undefined ? overrides.mood : mood
    const nextRating = overrides.rating !== undefined ? overrides.rating : rating
    const nextClasses = overrides.classesTaken !== undefined ? overrides.classesTaken : classesTaken
    const nextNote = overrides.note !== undefined ? overrides.note : note
    const nextTopic = overrides.topic !== undefined ? overrides.topic : topic
    setBusy(true)
    try {
      const saved = await saveDoorRemark(result.student.id, {
        docId: result.docId,
        topic: nextTopic,
        mood: nextMood,
        note: nextNote,
        rating: nextRating,
        classesTaken: nextClasses,
        pinTeacherNote: pinNote,
      })
      if (saved.topic) setLastTopic(saved.topic)
      const mergedToday = {
        ...result.today,
        topic: saved.topic,
        mood: saved.mood,
        note: saved.note,
        rating: saved.rating,
        classesTaken: saved.classesTaken,
      }
      await syncDoorPasses(result.student.id, passes, result.dir, mergedToday, saved.mood || saved.topic || '')
      setResult((prev) => prev ? ({
        ...prev,
        docId: saved.docId || prev.docId,
        today: mergedToday,
      }) : prev)
      setRemarkSaved(true)
      if (sound) sfxChime()
      toast.success(
        overrides.rating !== undefined
          ? `${result.student.name.split(' ')[0]} · Daily score ${nextRating ? `${nextRating}/10` : 'cleared'} ✓`
          : overrides.mood !== undefined
            ? `${result.student.name.split(' ')[0]} · ${nextMood || 'Cleared'} ✓`
            : 'Jarvis Desk Report synced to Portal & Wallet ✓',
      )
      onScan?.()
    } catch (err) {
      console.error(err)
      toast.error('Could not save report — check admin login')
    } finally {
      setBusy(false)
    }
  }

  const quickChipTap = (label) => {
    const nextMood = mood === label ? '' : label
    setMood(nextMood)
    setRemarkSaved(false)
    saveComment(null, { mood: nextMood })
  }

  const quickRateTap = (scoreNum) => {
    const next = rating === scoreNum ? null : scoreNum
    setRating(next)
    setRemarkSaved(false)
    saveComment(null, { rating: next })
  }

  const addClassSlot = (subj = draftSub, tm = draftTime) => {
    const cleanSub = String(subj || '').trim()
    const cleanTime = String(tm || '').trim()
    if (!cleanSub) return
    const exists = classesTaken.some((c) => c.subject.toLowerCase() === cleanSub.toLowerCase() && c.time === cleanTime)
    if (exists) return
    const next = [...classesTaken, { subject: cleanSub, time: cleanTime }].slice(0, 6)
    setClassesTaken(next)
    setRemarkSaved(false)
    saveComment(null, { classesTaken: next })
  }

  const removeClassSlot = (idx) => {
    const next = classesTaken.filter((_, i) => i !== idx)
    setClassesTaken(next)
    setRemarkSaved(false)
    saveComment(null, { classesTaken: next })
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
                <button
                  type="button"
                  onClick={() => setHudOpen(true)}
                  className="text-xs px-3 py-1.5 rounded-lg font-semibold"
                  style={{
                    background: 'rgba(56,189,248,0.16)',
                    color: '#7DD3FC',
                    border: '1px solid rgba(56,189,248,0.42)',
                  }}
                >
                  ⌖ Open Jarvis HUD
                </button>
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
                {!showComposer && (
                  <button
                    type="button"
                    onClick={() => setShowComposer(true)}
                    className="text-xs px-3 py-1.5 rounded-lg font-semibold bg-white/10 text-white border border-white/15"
                  >
                    ✍ Quick note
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
                  Quick Telemetry · Score: {rating ? `${rating}/10` : 'Unrated'} {classesTaken.length ? `· ${classesTaken.length} class${classesTaken.length > 1 ? 'es' : ''}` : ''}
                </div>
                {remarkSaved && <span className="text-xs text-emerald-300 font-semibold">✓ Synced to Portal</span>}
              </div>

              {/* 1-10 Quick Score Bar */}
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-[11px] text-gray-300 mr-1 font-medium">Today /10:</span>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => {
                  const sel = rating === n
                  const clr = n >= 8 ? '#4ADE80' : n >= 5 ? 'var(--accent-light)' : '#FCA5A5'
                  return (
                    <button
                      key={n}
                      type="button"
                      disabled={busy}
                      onClick={() => quickRateTap(n)}
                      className="w-7 h-7 rounded-lg text-xs font-bold transition-all disabled:opacity-50"
                      style={{
                        background: sel ? (n >= 8 ? 'rgba(61,220,132,0.24)' : n >= 5 ? 'rgba(var(--accent-rgb),0.26)' : 'rgba(224,92,66,0.24)') : 'rgba(6,14,27,0.6)',
                        border: `1px solid ${sel ? clr : 'rgba(226,236,248,0.14)'}`,
                        color: sel ? clr : 'rgba(226,236,248,0.72)',
                      }}
                    >
                      {n}
                    </button>
                  )
                })}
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

              {/* Single-line instant comment bar */}
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  enterKeyHint="send"
                  value={note}
                  onChange={(e) => { setNote(e.target.value); setRemarkSaved(false) }}
                  placeholder={`Comment on ${String(result.student.name || '').split(' ')[0]}…`}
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
                    href={dailyReportWaHref(result.student, result.today, { topic, mood, note, rating, classesTaken })}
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
            </form>
          )}
        </div>
      )}

      {/* ─── J.A.R.V.I.S. TACTICAL STUDENT TELEMETRY POPUP HUD ─── */}
      {hudOpen && result?.student && (() => {
        const s = result.student
        const p = result.pass
        const pts = p?.points ?? s.xp ?? 0
        const rank = tierOf(pts)
        const dur = doorDuration(result.today?.inAt, result.today?.outAt, result.today?.inTime, result.today?.outTime)
        const inText = result.today?.inAt ? clock(result.today.inAt) : (result.today?.inTime || '—')
        const outText = result.today?.outTime ? (result.today?.outAt ? clock(result.today.outAt) : result.today.outTime) : 'Active / Pending'
        const guardianTel = phoneOf(s.fatherPhone || s.parentPhone || s.phone)
        const ratingTint = !rating ? '#94A3B8' : rating >= 8 ? '#4ADE80' : rating >= 5 ? '#FAE6A2' : '#FCA5A5'
        const ratingVerdict = !rating ? 'Tap 1–10 score' : rating >= 9 ? 'Peak Form' : rating >= 7 ? 'Solid Focus' : rating >= 5 ? 'Steady Class' : 'Needs Check-in'

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Jarvis Telemetry for ${s.name}`}
            className="fixed inset-0 z-[220] flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
            style={{ background: 'rgba(2, 6, 14, 0.86)', backdropFilter: 'blur(12px)' }}
            onClick={(e) => { if (e.target === e.currentTarget) setHudOpen(false) }}
          >
            <div
              className="relative w-full max-w-2xl rounded-2xl p-4 sm:p-5 space-y-4 my-auto max-h-[92vh] overflow-y-auto"
              style={{
                background: 'linear-gradient(155deg, rgba(10, 22, 41, 0.98) 0%, rgba(5, 11, 22, 0.99) 100%)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                boxShadow: '0 0 42px rgba(56, 189, 248, 0.16), 0 24px 70px rgba(0, 0, 0, 0.82)',
              }}
            >
              {/* Jarvis Holographic Corner Brackets */}
              <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-sky-400/70 rounded-tl" aria-hidden />
              <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-sky-400/70 rounded-tr" aria-hidden />
              <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-sky-400/70 rounded-bl" aria-hidden />
              <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-sky-400/70 rounded-br" aria-hidden />

              {/* HUD Top Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-sky-400/20">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-300">
                    <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                    <span>J.A.R.V.I.S. Desk Telemetry</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-white tracking-wider">{result.big}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1 truncate" style={{ fontFamily: 'var(--font-display)' }}>
                    {s.name}
                  </h3>
                  <p className="text-xs text-gray-300 mt-0.5">
                    {[s.batch || s.classGroup, s.board, s.rollNo && `Roll ${s.rollNo}`, s.fatherName && `Parent: ${s.fatherName}`].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setHudOpen(false)}
                  aria-label="Close telemetry popup"
                  className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-gray-300 hover:text-white bg-white/10 hover:bg-white/20 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* 4 Telemetry Vitals */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="rounded-xl p-2.5 bg-black/35 border border-sky-400/20">
                  <div className="text-[10px] uppercase tracking-wider text-sky-300/80">Gate In / Out</div>
                  <div className="text-xs sm:text-sm font-bold text-white mt-1">{inText}</div>
                  <div className="text-[11px] text-gray-400 truncate">Out: {outText}{dur ? ` (${dur})` : ''}</div>
                </div>
                <div className="rounded-xl p-2.5 bg-black/35 border border-[rgba(var(--accent-rgb),0.28)]">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--accent-light)]">Rank &amp; Points</div>
                  <div className="text-sm font-bold text-[var(--accent-light)] mt-1">{rank.tier.name}</div>
                  <div className="text-[11px] text-gray-300">{pts} pts{s.streak ? ` · ${s.streak}d streak` : ''}</div>
                </div>
                <div className="rounded-xl p-2.5 bg-black/35 border border-emerald-400/20">
                  <div className="text-[10px] uppercase tracking-wider text-emerald-300">Latest / Est %</div>
                  <div className="text-sm font-bold text-emerald-300 mt-1">
                    {s.lastExamPercent != null ? `${Math.round(s.lastExamPercent)}%` : p?.est ? `${p.est}%` : '—'}
                  </div>
                  <div className="text-[11px] text-gray-400">{s.lastClassRating ? `Prev Class: ${s.lastClassRating}/10` : 'Updated live'}</div>
                </div>
                <div className="rounded-xl p-2.5 bg-black/35 border border-white/15">
                  <div className="text-[10px] uppercase tracking-wider text-gray-300">Daily Score</div>
                  <div className="text-sm font-bold mt-1" style={{ color: ratingTint }}>
                    {rating ? `${rating}/10` : 'Unrated'}
                  </div>
                  <div className="text-[11px]" style={{ color: ratingTint }}>{ratingVerdict}</div>
                </div>
              </div>

              {/* 1-Tap Check IN / OUT + Bonus Points */}
              <div className="flex flex-wrap items-center gap-2">
                {result.code && (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handle(result.code, { forceIn: true, bypassCooldown: true })}
                      className="text-xs px-3.5 py-2 rounded-xl font-bold transition-all disabled:opacity-50"
                      style={{
                        background: result.today?.inTime && !result.today?.outTime ? 'rgba(61,220,132,0.24)' : 'rgba(61,220,132,0.12)',
                        border: '1px solid rgba(61,220,132,0.52)',
                        color: '#7CF0AE',
                      }}
                    >
                      🟢 {result.today?.inTime && !result.today?.outTime ? 'Checked IN' : 'Mark IN now'}
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handle(result.code, { forceOut: true, bypassCooldown: true })}
                      className="text-xs px-3.5 py-2 rounded-xl font-bold transition-all disabled:opacity-50"
                      style={{
                        background: result.today?.outTime ? 'rgba(var(--accent-rgb),0.26)' : 'rgba(var(--accent-rgb),0.14)',
                        border: '1px solid rgba(var(--accent-rgb),0.5)',
                        color: 'var(--accent-light)',
                      }}
                    >
                      🚪 {result.today?.outTime ? 'Checked OUT' : 'Mark OUT now'}
                    </button>
                  </>
                )}
                {EARN.filter((x) => x.k !== 'show').map((x) => (
                  <button
                    key={x.k}
                    type="button"
                    disabled={busy}
                    onClick={() => grantBonus(x)}
                    className="text-[11px] px-2.5 py-2 rounded-xl font-semibold bg-white/5 hover:bg-white/10 text-gray-200 border border-white/15 disabled:opacity-50"
                  >
                    +{x.pts} {x.k === 'pyq' ? '🏛 PYQ' : x.label.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Daily Class Performance 1 - 10 Scale */}
              <div className="rounded-xl p-3 bg-black/35 border border-white/10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    Daily Class Performance (1 – 10)
                  </span>
                  <span className="text-xs font-bold" style={{ color: ratingTint }}>
                    {rating ? `${rating}/10 · ${ratingVerdict}` : 'Select score (auto-saves)'}
                  </span>
                </div>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => {
                    const active = rating === n
                    const clr = n >= 8 ? '#4ADE80' : n >= 5 ? 'var(--accent-light)' : '#FCA5A5'
                    return (
                      <button
                        key={n}
                        type="button"
                        disabled={busy}
                        onClick={() => quickRateTap(n)}
                        className="py-2 rounded-xl text-sm font-bold transition-all disabled:opacity-50"
                        style={{
                          background: active
                            ? (n >= 8 ? 'rgba(61,220,132,0.28)' : n >= 5 ? 'rgba(var(--accent-rgb),0.28)' : 'rgba(224,92,66,0.28)')
                            : 'rgba(13,27,50,0.75)',
                          border: `1.5px solid ${active ? clr : 'rgba(226,236,248,0.14)'}`,
                          color: active ? clr : 'rgba(226,236,248,0.8)',
                          boxShadow: active ? `0 0 14px ${clr}33` : 'none',
                        }}
                      >
                        {n}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Specific Classes Taken & Their Timings */}
              <div className="rounded-xl p-3 bg-black/35 border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                    Classes Taken &amp; Time Slots ({classesTaken.length})
                  </span>
                  <span className="text-[11px] text-gray-400">Visible live on Parent &amp; Student Portal</span>
                </div>

                {classesTaken.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {classesTaken.map((c, idx) => (
                      <span
                        key={`${c.subject}-${c.time}-${idx}`}
                        className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: 'rgba(56,189,248,0.14)', border: '1px solid rgba(56,189,248,0.4)', color: '#BAE6FD' }}
                      >
                        <span>📚 {c.subject}{c.time ? ` · ${c.time}` : ''}</span>
                        <button
                          type="button"
                          onClick={() => removeClassSlot(idx)}
                          className="text-sky-200 hover:text-white ml-0.5"
                          aria-label={`Remove ${c.subject}`}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <select
                    value={CLASS_SUBJECTS.includes(draftSub) ? draftSub : '__custom'}
                    onChange={(e) => {
                      const val = e.target.value
                      setDraftSub(val === '__custom' ? '' : val)
                    }}
                    className="sm:col-span-5 rounded-xl px-3 py-2 text-xs sm:text-sm text-white bg-[#091529] border border-white/15"
                  >
                    {CLASS_SUBJECTS.map((sub) => <option key={sub} value={sub}>{sub}</option>)}
                    <option value="__custom">Custom subject…</option>
                  </select>
                  {!CLASS_SUBJECTS.includes(draftSub) && (
                    <input
                      value={draftSub}
                      onChange={(e) => setDraftSub(e.target.value)}
                      placeholder="Custom class name"
                      className="sm:col-span-5 rounded-xl px-3 py-2 text-xs sm:text-sm text-white bg-[#091529] border border-sky-400/35"
                    />
                  )}
                  <select
                    value={CLASS_TIME_SLOTS.includes(draftTime) ? draftTime : '__customTime'}
                    onChange={(e) => {
                      const val = e.target.value
                      setDraftTime(val === '__customTime' ? '' : val)
                    }}
                    className="sm:col-span-5 rounded-xl px-3 py-2 text-xs sm:text-sm text-white bg-[#091529] border border-white/15"
                  >
                    {CLASS_TIME_SLOTS.map((tm) => <option key={tm} value={tm}>{tm}</option>)}
                    <option value="__customTime">Custom time…</option>
                  </select>
                  {!CLASS_TIME_SLOTS.includes(draftTime) && (
                    <input
                      value={draftTime}
                      onChange={(e) => setDraftTime(e.target.value)}
                      placeholder="e.g. 04:15–05:45 PM"
                      className="sm:col-span-5 rounded-xl px-3 py-2 text-xs sm:text-sm text-white bg-[#091529] border border-sky-400/35"
                    />
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => addClassSlot()}
                    className="sm:col-span-2 px-3 py-2 rounded-xl text-xs font-bold bg-sky-400/20 text-sky-200 border border-sky-400/45 hover:bg-sky-400/30 disabled:opacity-50"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* Mood + Remark Form + WhatsApp */}
              <form onSubmit={(e) => saveComment(e)} className="space-y-3">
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
                          background: active ? 'rgba(var(--accent-rgb),0.26)' : 'rgba(6,14,27,0.72)',
                          border: `1px solid ${active ? 'var(--accent)' : 'rgba(226,236,248,0.15)'}`,
                          color: active ? 'var(--accent-light)' : 'var(--bone-dim)',
                        }}
                      >
                        {m.emoji} {m.label}
                      </button>
                    )
                  })}
                </div>

                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => { setNote(e.target.value); setRemarkSaved(false) }}
                  placeholder={`Write Surinder Sir's daily note for ${String(s.name || '').split(' ')[0]} & parent…`}
                  className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-gray-400 resize-none"
                  style={{ background: 'rgba(6,14,27,0.8)', border: '1px solid rgba(226,236,248,0.2)', fontSize: 15 }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-1.5 text-xs text-gray-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={pinNote}
                      onChange={(e) => setPinNote(e.target.checked)}
                      className="accent-[var(--accent)]"
                    />
                    Pin to Student &amp; Parent Portal
                  </label>
                  <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={busy}
                      className="flex-1 sm:flex-none text-xs sm:text-sm px-4 py-2.5 rounded-xl font-bold disabled:opacity-50"
                      style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
                    >
                      {busy ? 'Syncing…' : remarkSaved ? '✓ Saved & Synced' : '💾 Save Full Report'}
                    </button>
                    <a
                      href={dailyReportWaHref(s, result.today, { topic, mood, note, rating, classesTaken })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none text-xs sm:text-sm px-4 py-2.5 rounded-xl font-bold inline-flex items-center justify-center gap-1.5"
                      style={{ background: 'rgba(37,211,102,0.16)', border: '1px solid rgba(37,211,102,0.45)', color: '#4ADE80' }}
                    >
                      💬 WhatsApp Parent
                    </a>
                    {guardianTel && (
                      <a
                        href={`tel:+${guardianTel}`}
                        className="text-xs px-3 py-2.5 rounded-xl font-semibold bg-white/10 text-white border border-white/15"
                      >
                        📞 Call
                      </a>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        )
      })()}
    </section>
  )
}
