'use client'

import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { collection, doc, getDocs, query, setDoc, updateDoc, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { PASS_CODE, PASS_PATH, clock, doorDuration, fmtCode, istDay, newCode, parentPass, studentPass, tierOf } from '@/lib/pass'
import { NOTE_CLASSES, NOTE_STREAMS } from '@/lib/handwrittenNotes'
import DoorScanner from '@/components/pass/DoorScanner'
import { DeskQrPrintBinder, DeskQrWall } from '@/components/pass/DeskQrSheet'
import { downloadDeskPassesPdf } from '@/components/pass/deskPdf'
import { dailyReportWaHref, recordMockResult, sendParentPassHref, sendStudentPassHref } from '@/components/pass/passAdminUtils'
import StudentControlModal from '@/components/pass/StudentControlModal'

/* ─── ADMIN · VISION PASSES + DESK COMMAND ───
   Unifies QR door scanning, check-in/out daily comments, A4 Desk QR Binder
   printing, live Desk Wall, Batch/Student Mock Test entry, and Student +
   Parent Apple/Google Wallet passes. */

const chip = (on) => ({
  background: on ? 'rgba(var(--accent-rgb),0.16)' : 'rgba(255,255,255,0.05)',
  border: `1px solid ${on ? 'rgba(var(--accent-rgb),0.48)' : 'rgba(226,236,248,0.12)'}`,
  color: on ? 'var(--accent-light)' : 'rgba(226,236,248,0.72)',
})

function TodayAtDoor({ students, rows, cardOf, onQuickDoor }) {
  const [filter, setFilter] = useState('all')
  const inside = (rows || []).filter((r) => !r.outTime).length
  const filtered = (rows || []).filter((r) => filter === 'all' || (filter === 'in' ? !r.outTime : !!r.outTime))

  return (
    <section className="glass-card rounded-2xl p-4 sm:p-5 space-y-3 min-w-0" aria-label="At the door today">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-semibold text-white text-base" style={{ fontFamily: 'var(--font-display)' }}>
            At the door today
          </div>
          <div className="text-xs text-gray-400">
            {rows ? `${inside} inside · ${rows.length - inside} gone home` : 'Loading…'}
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[['all', 'All'], ['in', 'Inside'], ['out', 'Gone home']].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className="text-xs px-2.5 py-1 rounded-lg font-medium transition-all"
              style={chip(filter === k)}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {rows && filtered.length === 0 && (
        <div className="text-sm text-gray-400 py-2">
          {rows.length === 0 ? 'Nobody scanned in yet today.' : 'No students match this filter today.'}
        </div>
      )}

      <div className="divide-y divide-white/[0.07]">
        {filtered.map((r) => {
          const p = cardOf[r.studentId]
          const dur = r.outTime ? doorDuration(r.inAt, r.outAt, r.inTime, r.outTime) : ''
          return (
            <div key={r.studentId} className="py-3 flex flex-wrap items-start justify-between gap-2.5 min-w-0">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-white text-sm">{r.student.name}</span>
                  {r.mood && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[rgba(var(--accent-rgb),0.14)] text-[var(--accent-light)] border border-[rgba(var(--accent-rgb),0.3)]">
                      {r.mood}
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-300 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span><b style={{ color: '#7CF0AE' }}>IN</b> {r.inAt ? clock(r.inAt) : r.inTime}</span>
                  {r.outTime ? (
                    <span>· <b style={{ color: 'var(--accent-light)' }}>OUT</b> {r.outAt ? clock(r.outAt) : r.outTime}{dur ? ` (${dur})` : ''}</span>
                  ) : (
                    <span className="text-emerald-300/80">· inside now</span>
                  )}
                </div>
                {(r.topic || r.note) && (
                  <p className="text-xs text-gray-400 break-words">
                    {r.topic && <span className="text-gray-300 font-medium">{r.topic}: </span>}
                    {r.note}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {p && (
                  <button
                    type="button"
                    onClick={() => onQuickDoor(p.code, !r.outTime)}
                    className="text-xs px-2.5 py-1.5 rounded-lg font-semibold"
                    style={chip(!r.outTime)}
                  >
                    {!r.outTime ? 'Check OUT + Note' : 'Edit Note'}
                  </button>
                )}
                <a
                  href={dailyReportWaHref(r.student, r)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-2.5 py-1.5 rounded-lg font-semibold"
                  style={{ background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.38)', color: '#4ADE80' }}
                >
                  💬 Parent
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* Modal/Drawer for logging Mock Test Results (either 1 student or a whole Batch at once). */
function MockScorePanel({ students, passes, initialStudent, batches, onClose, onSaved }) {
  const [mode, setMode] = useState(initialStudent ? 'single' : 'batch')
  const [batchFilter, setBatchFilter] = useState(initialStudent?.batch || initialStudent?.classGroup || batches[0] || 'All')
  const [selectedSid, setSelectedSid] = useState(initialStudent?.id || students[0]?.id || '')
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [maxScore, setMaxScore] = useState('100')
  const [awardPoints, setAwardPoints] = useState(true)
  const [busy, setBusy] = useState(false)

  // Single student scores
  const [singleScore, setSingleScore] = useState('')
  const [singleRank, setSingleRank] = useState('')
  const [singleRemarks, setSingleRemarks] = useState('')

  // Batch entries: { [sid]: { score, remarks } }
  const [batchEntries, setBatchEntries] = useState({})

  const batchStudents = useMemo(() => {
    if (!batchFilter || batchFilter === 'All') return students
    return students.filter((s) => (s.batch || s.classGroup) === batchFilter)
  }, [students, batchFilter])

  const submit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return toast.error('Enter mock test name (e.g. Board Mock #2)')
    const maxNum = Math.max(1, Number(maxScore) || 100)
    setBusy(true)

    try {
      const updatedPassesMap = new Map()
      let count = 0

      if (mode === 'single') {
        const stu = students.find((s) => s.id === selectedSid)
        if (!stu) return toast.error('Select a student')
        if (singleScore === '' || Number.isNaN(Number(singleScore))) return toast.error('Enter valid score')
        const res = await recordMockResult(stu, passes, {
          title, subject, score: Number(singleScore), maxScore: maxNum, rank: singleRank, remarks: singleRemarks, awardPoints,
        })
        res.updatedPasses.forEach((p) => updatedPassesMap.set(p.code, p))
        count = 1
      } else {
        const queue = batchStudents.filter((s) => {
          const v = batchEntries[s.id]?.score
          return v !== undefined && String(v).trim() !== '' && !Number.isNaN(Number(v))
        })
        if (!queue.length) return toast.error('Enter at least one student score')
        for (const stu of queue) {
          const row = batchEntries[stu.id]
          const res = await recordMockResult(stu, passes, {
            title, subject, score: Number(row.score), maxScore: maxNum, remarks: row.remarks || '', awardPoints,
          })
          res.updatedPasses.forEach((p) => updatedPassesMap.set(p.code, p))
          count++
        }
      }

      toast.success(`Published ${count} mock result${count > 1 ? 's' : ''} to Portal & Wallets!`)
      onSaved(Array.from(updatedPassesMap.values()))
      onClose()
    } catch (err) {
      console.error(err)
      toast.error('Could not save mock test scores')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="glass-card rounded-2xl p-4 sm:p-5 border border-[rgba(var(--accent-rgb),0.45)] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            Publish Mock Test Results
          </h3>
          <p className="text-xs text-gray-400">
            Saves straight to student &amp; parent Portal, updates Est. Board Score &amp; syncs Apple/Google Wallets.
          </p>
        </div>
        <button type="button" onClick={onClose} className="text-xs px-3 py-1.5 rounded-lg bg-white/10 text-gray-300">
          ✕ Close
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setMode('single')} className="text-xs px-3 py-1.5 rounded-lg font-semibold" style={chip(mode === 'single')}>
          Single Student
        </button>
        <button type="button" onClick={() => setMode('batch')} className="text-xs px-3 py-1.5 rounded-lg font-semibold" style={chip(mode === 'batch')}>
          Whole Batch Sheet
        </button>
      </div>

      <form onSubmit={submit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Test title (e.g. Sunday Mock #3)"
            className="w-full rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500"
            style={{ background: 'rgba(6,14,27,0.72)', border: '1px solid rgba(226,236,248,0.16)' }}
            required
          />
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g. Maths / Physics)"
            className="w-full rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500"
            style={{ background: 'rgba(6,14,27,0.72)', border: '1px solid rgba(226,236,248,0.16)' }}
          />
          <input
            type="number"
            min="1"
            value={maxScore}
            onChange={(e) => setMaxScore(e.target.value)}
            placeholder="Max marks (e.g. 100)"
            className="w-full rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500"
            style={{ background: 'rgba(6,14,27,0.72)', border: '1px solid rgba(226,236,248,0.16)' }}
          />
        </div>

        {mode === 'single' ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              value={selectedSid}
              onChange={(e) => setSelectedSid(e.target.value)}
              className="w-full rounded-xl px-3 py-2 text-sm text-white"
              style={{ background: 'rgba(6,14,27,0.85)', border: '1px solid rgba(226,236,248,0.16)' }}
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.batch || s.classGroup || 'Student'})</option>
              ))}
            </select>
            <input
              type="number"
              step="0.5"
              value={singleScore}
              onChange={(e) => setSingleScore(e.target.value)}
              placeholder={`Marks scored (out of ${maxScore || 100})`}
              className="w-full rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500"
              style={{ background: 'rgba(6,14,27,0.72)', border: '1px solid rgba(226,236,248,0.16)' }}
              required
            />
            <input
              value={singleRank}
              onChange={(e) => setSingleRank(e.target.value)}
              placeholder="Rank (optional, e.g. #2)"
              className="w-full rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500"
              style={{ background: 'rgba(6,14,27,0.72)', border: '1px solid rgba(226,236,248,0.16)' }}
            />
            <input
              value={singleRemarks}
              onChange={(e) => setSingleRemarks(e.target.value)}
              placeholder="Feedback for student & parent (e.g. Strong Calculus, revise Vectors)"
              className="sm:col-span-3 w-full rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500"
              style={{ background: 'rgba(6,14,27,0.72)', border: '1px solid rgba(226,236,248,0.16)' }}
            />
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {['All', ...batches].map((b) => (
                <button key={b} type="button" onClick={() => setBatchFilter(b)} className="text-xs px-2.5 py-1 rounded-lg" style={chip(batchFilter === b)}>
                  {b}
                </button>
              ))}
            </div>
            <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
              {batchStudents.map((s) => (
                <div key={s.id} className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-white/[0.03] p-2 rounded-xl border border-white/10">
                  <div className="min-w-[8rem] flex-1">
                    <div className="text-xs font-semibold text-white truncate">{s.name}</div>
                    <div className="text-[11px] text-gray-400">{s.rollNo ? `Roll ${s.rollNo}` : s.batch || ''}</div>
                  </div>
                  <input
                    type="number"
                    step="0.5"
                    placeholder={`/${maxScore || 100}`}
                    value={batchEntries[s.id]?.score || ''}
                    onChange={(e) => setBatchEntries((prev) => ({ ...prev, [s.id]: { ...prev[s.id], score: e.target.value } }))}
                    className="w-24 rounded-lg px-2.5 py-1.5 text-sm text-white"
                    style={{ background: 'rgba(6,14,27,0.75)', border: '1px solid rgba(226,236,248,0.16)' }}
                  />
                  <input
                    placeholder="Short feedback (optional)"
                    value={batchEntries[s.id]?.remarks || ''}
                    onChange={(e) => setBatchEntries((prev) => ({ ...prev, [s.id]: { ...prev[s.id], remarks: e.target.value } }))}
                    className="w-full sm:w-48 rounded-lg px-2.5 py-1.5 text-xs text-white"
                    style={{ background: 'rgba(6,14,27,0.75)', border: '1px solid rgba(226,236,248,0.16)' }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <label className="inline-flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
            <input type="checkbox" checked={awardPoints} onChange={(e) => setAwardPoints(e.target.checked)} className="accent-[var(--accent)]" />
            Also award +50 Vision Points &amp; sync phone wallets
          </label>
          <button
            type="submit"
            disabled={busy}
            className="text-xs sm:text-sm px-5 py-2.5 rounded-xl font-semibold disabled:opacity-50"
            style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
          >
            {busy ? 'Publishing…' : '📊 Publish Mock Results'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default function PassesAdmin() {
  const [passes, setPasses] = useState([])
  const [students, setStudents] = useState([])
  const [todayRows, setTodayRows] = useState(null)
  const [wallet, setWallet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [code, setCode] = useState('')
  const [tick, setTick] = useState(0)

  const [search, setSearch] = useState('')
  const [batch, setBatch] = useState('All')
  const [viewMode, setViewMode] = useState('list')   // 'list' | 'wall'
  const [mockTarget, setMockTarget] = useState(null) // null | { student }
  const [externalScan, setExternalScan] = useState(null)
  const [selectedIds, setSelectedIds] = useState(() => new Set())
  const [includeParentInPdf, setIncludeParentInPdf] = useState(false)
  const [pdfBusy, setPdfBusy] = useState(false)
  const [customNotes, setCustomNotes] = useState([])
  const [manageStudent, setManageStudent] = useState(null)

  useEffect(() => {
    ;(async () => {
      try {
        const [ps, ss, ns] = await Promise.all([
          getDocs(collection(db, 'passes')),
          getDocs(collection(db, 'students')),
          getDocs(collection(db, 'notes')).catch(() => ({ docs: [] })),
        ])
        setPasses(ps.docs.map((d) => d.data()).sort((a, b) => (b.createdAtISO || '').localeCompare(a.createdAtISO || '')))
        setStudents(ss.docs.map((d) => ({ id: d.id, ...d.data() })).filter((s) => s.name).sort((a, b) => a.name.localeCompare(b.name)))
        setCustomNotes(ns.docs.map((d) => ({ id: d.id, ...d.data() })))
      } catch (e) {
        console.error(e)
        toast.error(e?.code === 'permission-denied' ? 'Sign in with the Firebase admin email to see passes.' : 'Could not load passes.')
      }
      setLoading(false)
    })()
    fetch('/api/pass/status').then((r) => r.json()).then(setWallet).catch(() => setWallet({ apple: false, google: false }))
  }, [])

  // Load today's door records for all students (shared by TodayAtDoor and DeskQrWall)
  useEffect(() => {
    if (!students.length) { setTodayRows([]); return }
    let alive = true
    const load = async () => {
      const { start, end } = istDay()
      const got = await Promise.all(students.map(async (s) => {
        try {
          const q = await getDocs(query(collection(db, 'students', s.id, 'attendance'), where('date', '>=', start), where('date', '<', end)))
          const d = q.docs.map((x) => x.data()).find((x) => x.inTime) || null
          return d && { studentId: s.id, student: s, ...d }
        } catch { return null }
      }))
      if (alive) {
        setTodayRows(got.filter(Boolean).sort((a, b) => String(b.inAt || b.inTime).localeCompare(String(a.inAt || a.inTime))))
      }
    }
    load()
    const t = setInterval(load, 60000)
    return () => { alive = false; clearInterval(t) }
  }, [students, tick])

  const cardOf = useMemo(() => Object.fromEntries(passes.filter((p) => p.kind === 'student').map((p) => [p.studentId, p])), [passes])
  const parentCardOf = useMemo(() => Object.fromEntries(passes.filter((p) => p.kind === 'parent').map((p) => [p.studentId, p])), [passes])
  const todayMap = useMemo(() => Object.fromEntries((todayRows || []).map((r) => [r.studentId, r])), [todayRows])
  const names = useMemo(() => Object.fromEntries(students.map((s) => [s.id, s.name])), [students])

  const batches = useMemo(() => {
    const set = new Set()
    students.forEach((s) => { const b = s.batch || s.classGroup; if (b) set.add(b) })
    return Array.from(set).sort()
  }, [students])

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase()
    return students.filter((s) => {
      const b = s.batch || s.classGroup || ''
      if (batch !== 'All' && b !== batch) return false
      if (!q) return true
      return [s.name, s.rollNo, b, s.fatherName, s.phone, cardOf[s.id]?.code, parentCardOf[s.id]?.code]
        .some((v) => String(v || '').toLowerCase().includes(q))
    })
  }, [students, batch, search, cardOf, parentCardOf])

  const guests = passes.filter((p) => p.kind === 'guest' || p.kind === 'crash')
  const studentCardsCount = passes.filter((p) => p.kind === 'student').length
  const parentCardsCount = passes.filter((p) => p.kind === 'parent').length
  const withoutStudentCard = students.filter((s) => !cardOf[s.id])
  const withoutParentCard = students.filter((s) => !parentCardOf[s.id])
  const missingAny = students.filter((s) => !cardOf[s.id] || !parentCardOf[s.id])

  const mergeUpdatedPasses = (updatedList) => {
    if (!updatedList?.length) return
    setPasses((prev) => {
      const byCode = new Map(prev.map((p) => [p.code, p]))
      updatedList.forEach((p) => byCode.set(p.code, p))
      return Array.from(byCode.values()).sort((a, b) => (b.createdAtISO || '').localeCompare(a.createdAtISO || ''))
    })
  }

  /* Issue Student Vision Pass AND linked Parent Guardian Pass cleanly in one pass. */
  const issueBoth = async (list) => {
    setBusy(true)
    const created = []
    const patched = []
    for (const s of list) {
      try {
        let sp = cardOf[s.id]
        let pp = parentCardOf[s.id]
        const sPatch = {}

        if (!sp && !pp) {
          const sCode = newCode()
          const pCode = newCode()
          sp = studentPass(sCode, s, pCode)
          pp = parentPass(pCode, s, sCode, sp)
          await Promise.all([setDoc(doc(db, 'passes', sp.code), sp), setDoc(doc(db, 'passes', pp.code), pp)])
          sPatch.passCode = sp.code
          sPatch.parentPassCode = pp.code
          created.push(sp, pp)
        } else {
          if (!sp) {
            sp = studentPass(newCode(), s, pp?.code || '')
            await setDoc(doc(db, 'passes', sp.code), sp)
            sPatch.passCode = sp.code
            created.push(sp)
            if (pp && !pp.studentCode) {
              await updateDoc(doc(db, 'passes', pp.code), { studentCode: sp.code })
              patched.push({ ...pp, studentCode: sp.code })
            }
          }
          if (!pp) {
            pp = parentPass(newCode(), s, sp.code, sp)
            await setDoc(doc(db, 'passes', pp.code), pp)
            sPatch.parentPassCode = pp.code
            created.push(pp)
            if (sp && !sp.parentCode) {
              await updateDoc(doc(db, 'passes', sp.code), { parentCode: pp.code })
              patched.push({ ...sp, parentCode: pp.code })
            }
          }
        }
        if (Object.keys(sPatch).length) await updateDoc(doc(db, 'students', s.id), sPatch)
      } catch (e) {
        console.error(e)
        toast.error(`Could not issue passes for ${s.name}`)
      }
    }
    const changed = [...created, ...patched]
    mergeUpdatedPasses(changed)
    if (created.length) {
      toast.success(list.length === 1 ? `Student & Parent passes ready for ${list[0].name}` : `Issued ${created.length} Student & Parent passes`)
    }
    setBusy(false)
    return changed
  }

  const toggleSelect = (sid) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(sid)) next.delete(sid)
      else next.add(sid)
      return next
    })
  }

  const allVisibleSelected = filteredStudents.length > 0 && filteredStudents.every((s) => selectedIds.has(s.id))
  const toggleSelectAllVisible = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (allVisibleSelected) filteredStudents.forEach((s) => next.delete(s.id))
      else filteredStudents.forEach((s) => next.add(s.id))
      return next
    })
  }

  const exportTargetStudents = useMemo(
    () => (selectedIds.size > 0 ? students.filter((s) => selectedIds.has(s.id)) : filteredStudents),
    [students, filteredStudents, selectedIds],
  )

  const downloadSelectedPdf = async () => {
    if (!exportTargetStudents.length) return toast.error('No students selected to download')
    setPdfBusy(true)
    try {
      let nextCardOf = { ...cardOf }
      let nextParentCardOf = { ...parentCardOf }

      const missing = exportTargetStudents.filter(
        (s) => !nextCardOf[s.id] || (includeParentInPdf && !nextParentCardOf[s.id]),
      )
      if (missing.length > 0) {
        toast(`Issuing missing passes for ${missing.length} student${missing.length > 1 ? 's' : ''} before building PDF…`, { icon: '🎟️' })
        const changed = await issueBoth(missing)
        for (const p of changed) {
          if (p.kind === 'student') nextCardOf[p.studentId] = p
          if (p.kind === 'parent') nextParentCardOf[p.studentId] = p
        }
      }

      const count = await downloadDeskPassesPdf({
        students: exportTargetStudents,
        cardOf: nextCardOf,
        parentCardOf: nextParentCardOf,
        includeParents: includeParentInPdf,
        batchLabel: selectedIds.size > 0 ? `${selectedIds.size} Selected` : batch,
      })
      if (count) toast.success(`Downloaded A4 PDF with ${count} QR pass${count > 1 ? 'es' : ''}`)
      else toast.error('Could not build passes PDF')
    } catch (e) {
      console.error(e)
      toast.error('Failed to generate passes PDF')
    } finally {
      setPdfBusy(false)
    }
  }

  const triggerQuickDoor = (passCode, forceOut = false, inspectOnly = false) => {
    setExternalScan({ seq: Date.now(), code: passCode, forceOut, inspectOnly, openNote: true })
  }

  const assignNoteClassStream = async (student, nextClass, nextStream) => {
    setBusy(true)
    try {
      const nc = nextClass ?? student.noteClass ?? 'Class 12'
      const ns = nextStream ?? student.noteStream ?? 'PCMB'
      const payload = { noteClass: nc, noteStream: ns, noteAccessMode: 'class', noteMatrix: {} }
      await updateDoc(doc(db, 'students', student.id), payload)
      setStudents((prev) => prev.map((x) => (x.id === student.id ? { ...x, ...payload } : x)))
      toast.success(`${student.name} → ${nc} (${ns}) Notes Unlocked ✓`)
    } catch {
      toast.error('Could not assign notes class')
    } finally {
      setBusy(false)
    }
  }

  const printDeskBinder = () => {
    const readyCount = exportTargetStudents.filter((s) => !!cardOf[s.id]).length
    if (!readyCount) return toast.error('Issue student cards first before printing the Desk QR sheet')
    document.body.setAttribute('data-desk-print', '1')
    const cleanup = () => document.body.removeAttribute('data-desk-print')
    window.addEventListener('afterprint', cleanup, { once: true })
    setTimeout(() => { window.print(); setTimeout(cleanup, 3000) }, 120)
  }

  const openByCode = (e) => {
    e.preventDefault()
    const c = code.replace(/\s/g, '').toUpperCase()
    if (!PASS_CODE.test(c)) return toast.error('A pass code is 8 letters and numbers, like 2YG2 BDME')
    window.open(`${PASS_PATH}/${c}`, '_blank', 'noopener')
  }

  const handleStudentUpdated = (updatedStu) => {
    setStudents((prev) => prev.map((x) => (x.id === updatedStu.id ? updatedStu : x)))
    setManageStudent(updatedStu)
  }

  const handleStudentDeleted = (sid, deletedCodes = []) => {
    const codeSet = new Set(deletedCodes)
    setStudents((prev) => prev.filter((x) => x.id !== sid))
    setPasses((prev) => prev.filter((p) => p.studentId !== sid && !codeSet.has(p.code)))
    setTodayRows((prev) => (prev ? prev.filter((r) => r.studentId !== sid) : prev))
    setSelectedIds((prev) => {
      if (!prev.has(sid)) return prev
      const next = new Set(prev)
      next.delete(sid)
      return next
    })
    setManageStudent(null)
    setTick((t) => t + 1)
  }

  if (loading) return <div className="py-12 text-center text-gray-400">Loading passes…</div>

  return (
    <>
      <div className="desk-print-hide space-y-6 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              Vision Passes &amp; Gate Command
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
              Scan Student or Guardian QRs, write daily checkout comments, publish mock scores &amp; print Desk QR sheets.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMockTarget(mockTarget ? null : { student: null })}
            className="text-xs sm:text-sm px-4 py-2 rounded-xl font-semibold shrink-0"
            style={{ background: 'rgba(var(--accent-rgb),0.16)', border: '1px solid rgba(var(--accent-rgb),0.45)', color: 'var(--accent-light)' }}
          >
            📊 Log Mock Score
          </button>
        </div>

        <DoorScanner
          names={names}
          students={students}
          passes={passes}
          externalScan={externalScan}
          onScan={() => setTick((t) => t + 1)}
          onPassesUpdate={mergeUpdatedPasses}
        />

        {mockTarget && (
          <MockScorePanel
            students={students}
            passes={passes}
            initialStudent={mockTarget.student}
            batches={batches}
            onClose={() => setMockTarget(null)}
            onSaved={mergeUpdatedPasses}
          />
        )}

        <TodayAtDoor
          students={students}
          rows={todayRows}
          cardOf={cardOf}
          onQuickDoor={triggerQuickDoor}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ['Guest & crash passes', guests.length],
            ['Student cards', studentCardsCount],
            ['Parent wallet passes', parentCardsCount],
            ['Missing pass', missingAny.length],
          ].map(([k, v]) => (
            <div key={k} className="glass-card rounded-2xl p-4 min-w-0">
              <div className="text-2xl sm:text-3xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>{v}</div>
              <div className="text-xs text-gray-400 mt-1">{k}</div>
            </div>
          ))}
        </div>

        <form onSubmit={openByCode} className="glass-card rounded-2xl p-4 flex flex-wrap gap-2.5 items-center min-w-0">
          <label htmlFor="pass-code" className="text-xs sm:text-sm text-gray-300 font-medium">Open pass by code</label>
          <input
            id="pass-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="2YG2 BDME"
            autoCapitalize="characters"
            className="flex-1 min-w-[9rem] rounded-xl px-3.5 py-2.5 text-white placeholder:text-gray-500"
            style={{ background: 'rgba(6,14,27,0.68)', border: '1px solid rgba(226,236,248,0.16)', fontSize: 16, letterSpacing: '0.1em' }}
          />
          <button
            className="text-sm px-4 py-2.5 rounded-xl font-semibold shrink-0"
            style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
          >
            Open
          </button>
        </form>

        {wallet && (
          <div className="glass-card rounded-2xl p-4 text-xs sm:text-sm text-gray-300 space-y-1">
            <div className="font-semibold text-white">Phone Wallets (Student &amp; Parent Passes)</div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span>Apple Wallet: {wallet.apple ? '✅ active' : '⏸ off (needs Apple Developer certs in Vercel)'}</span>
              <span>Google Wallet: {wallet.google ? '✅ active' : '⏸ off (needs Google Wallet keys in Vercel)'}</span>
            </div>
            <div className="text-xs text-gray-400">
              Every issued pass also updates live in browser &amp; syncs whenever Student/Parent taps IN, earns points, or gets a mock score.
            </div>
          </div>
        )}

        {/* Enrolled students + Desk QR Wall + A4 Print Sheet */}
        <section className="space-y-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="text-lg sm:text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              Enrolled Students &amp; Desk QRs ({filteredStudents.length}/{students.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {missingAny.length > 0 && (
                <button
                  type="button"
                  disabled={busy || pdfBusy}
                  onClick={() => issueBoth(missingAny)}
                  className="text-xs px-3 py-2 rounded-xl font-semibold disabled:opacity-50"
                  style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
                >
                  🎟️ Issue All ({missingAny.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setViewMode((v) => (v === 'list' ? 'wall' : 'list'))}
                className="text-xs px-3 py-2 rounded-xl font-semibold"
                style={chip(viewMode === 'wall')}
              >
                {viewMode === 'wall' ? '☰ List View' : '▦ Desk QR Wall'}
              </button>
              <button
                type="button"
                disabled={busy || pdfBusy || !exportTargetStudents.length}
                onClick={downloadSelectedPdf}
                className="text-xs px-3 py-2 rounded-xl font-semibold disabled:opacity-50"
                style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
              >
                {pdfBusy
                  ? 'Building PDF…'
                  : selectedIds.size > 0
                    ? `⬇ Download Passes PDF (${selectedIds.size})`
                    : `⬇ Download PDF (${filteredStudents.length})`}
              </button>
              <button
                type="button"
                onClick={printDeskBinder}
                className="text-xs px-3 py-2 rounded-xl font-semibold"
                style={chip(false)}
              >
                🖨 Print Sheet
              </button>
            </div>
          </div>

          {/* Search, Batch Pills & Multi-Select Toolbar */}
          <div className="space-y-2.5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student name, roll no, parent or pass code…"
              className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500"
              style={{ background: 'rgba(6,14,27,0.68)', border: '1px solid rgba(226,236,248,0.16)' }}
            />
            {batches.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {['All', ...batches].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBatch(b)}
                    className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 font-medium transition-all"
                    style={chip(batch === b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSelectAllVisible}
                  className="px-2.5 py-1 rounded-lg font-semibold"
                  style={chip(allVisibleSelected)}
                >
                  {allVisibleSelected ? '✓ Deselect visible' : `☑ Select all (${filteredStudents.length})`}
                </button>
                {selectedIds.size > 0 && (
                  <>
                    <span className="text-[var(--accent-light)] font-semibold">{selectedIds.size} selected</span>
                    <button
                      type="button"
                      onClick={() => setSelectedIds(new Set())}
                      className="text-gray-400 hover:text-white underline underline-offset-2"
                    >
                      Clear
                    </button>
                  </>
                )}
              </div>

              <label className="inline-flex items-center gap-1.5 text-gray-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeParentInPdf}
                  onChange={(e) => setIncludeParentInPdf(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                Include Parent Passes in PDF
              </label>
            </div>
          </div>

          {viewMode === 'wall' ? (
            <DeskQrWall
              students={filteredStudents}
              cardOf={cardOf}
              parentCardOf={parentCardOf}
              todayMap={todayMap}
              selectedIds={selectedIds}
              onToggleSelect={toggleSelect}
              onQuickDoor={triggerQuickDoor}
              onOpenMock={(s) => setMockTarget({ student: s })}
            />
          ) : (
            <div className="space-y-3">
              {filteredStudents.length === 0 && (
                <div className="text-gray-400 text-sm py-4">No enrolled students match.</div>
              )}
              {filteredStudents.map((s) => {
                const p = cardOf[s.id]
                const pp = parentCardOf[s.id]
                const door = todayMap[s.id]
                const selected = selectedIds.has(s.id)
                return (
                  <div
                    key={s.id}
                    className="glass-card rounded-2xl p-4 space-y-3 min-w-0"
                    style={selected ? { borderColor: 'rgba(var(--accent-rgb),0.55)' } : undefined}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 min-w-0">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleSelect(s.id)}
                          aria-label={`Select ${s.name}`}
                          className="mt-1 accent-[var(--accent)] w-4 h-4 shrink-0 cursor-pointer"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-white text-base">{s.name}</span>
                            {door?.inTime && (
                              <span
                                className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                                style={{
                                  background: door.outTime ? 'rgba(var(--accent-rgb),0.16)' : 'rgba(61,220,132,0.16)',
                                  color: door.outTime ? 'var(--accent-light)' : '#7CF0AE',
                                }}
                              >
                                {door.outTime ? `Out ${door.outAt ? clock(door.outAt) : door.outTime}` : `In ${door.inAt ? clock(door.inAt) : door.inTime}`}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-300 mt-0.5">
                            {[s.batch || s.classGroup, s.board, s.rollNo && `Roll ${s.rollNo}`].filter(Boolean).join(' · ')}
                          </div>
                          <div className="text-xs text-gray-400">
                            {[s.fatherName && `Parent: ${s.fatherName}`, s.phone].filter(Boolean).join(' · ')}
                          </div>
                          {(s.studentAccount?.id || s.studentAccount?.loginId || s.parentAccount?.id || s.parentAccount?.loginId || s.noteAccessMode === 'custom') && (
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                              {(s.studentAccount?.id || s.studentAccount?.loginId) && (
                                <span className="text-[11px] px-2 py-0.5 rounded-md font-mono" style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.35)', color: '#6EE7B7' }}>
                                  🔑 Student: {s.studentAccount.id || s.studentAccount.loginId}
                                </span>
                              )}
                              {(s.parentAccount?.id || s.parentAccount?.loginId) && (
                                <span className="text-[11px] px-2 py-0.5 rounded-md font-mono" style={{ background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.35)', color: '#7DD3FC' }}>
                                  🔑 Parent: {s.parentAccount.id || s.parentAccount.loginId}
                                </span>
                              )}
                              {s.noteAccessMode === 'custom' && (
                                <span className="text-[11px] px-2 py-0.5 rounded-md" style={{ background: 'rgba(var(--accent-rgb),0.14)', border: '1px solid rgba(var(--accent-rgb),0.35)', color: 'var(--accent-light)' }}>
                                  📓 Custom Notes ({Object.values(s.noteMatrix || {}).filter(Boolean).length})
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {p && (
                        <span className="text-xs px-3 py-1 rounded-full font-semibold shrink-0" style={chip(true)}>
                          {tierOf(p.points).tier.name} · {p.points || 0} pts{p.est ? ` · ${p.est}% est` : ''}
                        </span>
                      )}
                    </div>

                    {/* Dead-Simple 1-Tap Class (10/11/12) + PCMB Notes Selector */}
                    <div className="flex flex-wrap items-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-black/30 border border-white/[0.08]">
                      <span className="text-[11px] font-semibold text-gray-300 mr-1">📚 Notes:</span>
                      {[...NOTE_CLASSES, 'All'].map((cls) => {
                        const onCls = s.noteClass === cls
                        return (
                          <button
                            key={cls}
                            type="button"
                            disabled={busy}
                            onClick={() => assignNoteClassStream(s, cls, s.noteStream || 'PCMB')}
                            className="text-[11px] px-2.5 py-1 rounded-lg font-semibold transition-all disabled:opacity-50"
                            style={{
                              background: onCls ? 'rgba(var(--accent-rgb),0.24)' : 'rgba(255,255,255,0.06)',
                              border: `1px solid ${onCls ? 'var(--accent)' : 'rgba(226,236,248,0.12)'}`,
                              color: onCls ? 'var(--accent-light)' : 'rgba(226,236,248,0.72)',
                            }}
                          >
                            {cls.replace('Class ', '')}
                          </button>
                        )
                      })}
                      <span className="text-gray-600 mx-0.5">|</span>
                      {NOTE_STREAMS.map((st) => {
                        const onSt = (s.noteStream || 'PCMB') === st
                        return (
                          <button
                            key={st}
                            type="button"
                            disabled={busy}
                            onClick={() => assignNoteClassStream(s, s.noteClass || 'Class 12', st)}
                            className="text-[11px] px-2.5 py-1 rounded-lg font-semibold transition-all disabled:opacity-50"
                            style={{
                              background: onSt && s.noteClass ? 'rgba(61,220,132,0.18)' : 'rgba(255,255,255,0.05)',
                              border: `1px solid ${onSt && s.noteClass ? 'rgba(61,220,132,0.5)' : 'rgba(226,236,248,0.12)'}`,
                              color: onSt && s.noteClass ? '#86EFAC' : 'rgba(226,236,248,0.68)',
                            }}
                          >
                            {st}
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {p ? (
                        <>
                          <button
                            type="button"
                            onClick={() => triggerQuickDoor(p.code, !!door?.inTime && !door?.outTime)}
                            className="text-xs px-3 py-1.5 rounded-lg font-semibold"
                            style={{
                              background: door?.inTime && !door?.outTime ? 'rgba(var(--accent-rgb),0.18)' : 'rgba(61,220,132,0.15)',
                              border: `1px solid ${door?.inTime && !door?.outTime ? 'rgba(var(--accent-rgb),0.45)' : 'rgba(61,220,132,0.4)'}`,
                              color: door?.inTime && !door?.outTime ? 'var(--accent-light)' : '#7CF0AE',
                            }}
                          >
                            {door?.inTime && !door?.outTime ? 'Check OUT + Rate' : door?.outTime ? 'Edit Daily Score' : 'Check IN'}
                          </button>
                          <button
                            type="button"
                            onClick={() => triggerQuickDoor(p.code, false, true)}
                            className="text-xs px-3 py-1.5 rounded-lg font-semibold"
                            style={{
                              background: 'rgba(56,189,248,0.14)',
                              border: '1px solid rgba(56,189,248,0.4)',
                              color: '#7DD3FC',
                            }}
                          >
                            ⌖ Jarvis HUD
                          </button>
                          <button
                            type="button"
                            onClick={() => setMockTarget({ student: s })}
                            className="text-xs px-3 py-1.5 rounded-lg font-semibold"
                            style={chip(false)}
                          >
                            📊 Log Mock
                          </button>
                          <a href={`${PASS_PATH}/${p.code}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={chip(false)}>
                            Student Card · {fmtCode(p.code)}
                          </a>
                          <a href={`${PASS_PATH}/${p.code}?print=1`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={chip(false)}>
                            🖨 Print
                          </a>
                          <a href={sendStudentPassHref(s, p)} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.35)', color: '#4ADE80' }}>
                            💬 Student Pass
                          </a>
                        </>
                      ) : null}

                      {pp ? (
                        <>
                          <a href={`${PASS_PATH}/${pp.code}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={chip(true)}>
                            🛡 Parent Card · {fmtCode(pp.code)}
                          </a>
                          <a href={sendParentPassHref(s, pp)} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={{ background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.4)', color: '#4ADE80' }}>
                            💬 Send Parent Pass
                          </a>
                        </>
                      ) : (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => issueBoth([s])}
                          className="text-xs px-3 py-1.5 rounded-lg font-semibold disabled:opacity-50"
                          style={chip(true)}
                        >
                          🎟️ {!p ? 'Issue Student + Parent Passes' : 'Issue Parent Pass'}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setManageStudent(s)}
                        className="text-xs px-3 py-1.5 rounded-lg font-semibold"
                        style={{ background: 'rgba(139,92,246,0.14)', border: '1px solid rgba(167,139,250,0.4)', color: '#DDD6FE' }}
                      >
                        ⚙ Logins · Notes · Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* Guest & Crash Tickets */}
        <section className="space-y-3 min-w-0">
          <h3 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            Tickets from Bookings: Demo Classes &amp; Crash Course Seats ({guests.length})
          </h3>
          {guests.length === 0 && (
            <div className="text-gray-400 text-sm">None yet. Every demo class or crash seat booked on the site generates one automatically.</div>
          )}
          {guests.map((p) => (
            <div key={p.code} className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3 min-w-0">
              <div className="flex-1 min-w-[11rem]">
                <div className="font-semibold text-white flex flex-wrap items-center gap-2">
                  <span>{p.first}</span>
                  <span className="text-gray-400 font-normal text-xs font-mono">{fmtCode(p.code)}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md" style={chip(p.kind === 'crash')}>
                    {p.kind === 'crash' ? 'CRASH COURSE SEAT' : 'DEMO CLASS'}
                  </span>
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{[p.course, p.when].filter(Boolean).join(' · ')}</div>
              </div>
              <span className="text-xs px-3 py-1.5 rounded-lg" style={chip(!!p.redeemedAt)}>
                {p.redeemedAt
                  ? `${p.kind === 'crash' ? 'Joined' : 'Redeemed'} ${new Date(p.redeemedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`
                  : p.kind === 'crash' ? 'Reserved, not yet joined' : 'Not yet redeemed'}
              </span>
              <a href={`${PASS_PATH}/${p.code}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg" style={chip(false)}>
                Open · stamp
              </a>
            </div>
          ))}
        </section>
      </div>

      {/* Printable A4 Desk Master QR Directory */}
      <DeskQrPrintBinder
        students={exportTargetStudents}
        cardOf={cardOf}
        batchLabel={selectedIds.size > 0 ? `${selectedIds.size} Selected` : batch}
      />

      {manageStudent && (
        <StudentControlModal
          student={manageStudent}
          customNotes={customNotes}
          onClose={() => setManageStudent(null)}
          onStudentUpdated={handleStudentUpdated}
          onStudentDeleted={handleStudentDeleted}
        />
      )}
    </>
  )
}
