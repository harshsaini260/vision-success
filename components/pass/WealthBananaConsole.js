'use client'

import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import {
  addDoc, collection, collectionGroup, deleteDoc, doc, getDocs,
  increment, orderBy, query, updateDoc,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { rupees } from '@/lib/fees'
import { EARN, tierOf } from '@/lib/pass'
import { awardStudentPoints, waHref } from '@/components/pass/passAdminUtils'
import { LabBuddy } from '@/components/CartoonCrew'
import { sfxBanana, sfxBoing, sfxChime } from '@/lib/sfx'

/* ─── WEALTH, POWER & BANANA SUPER-COMMAND (ADMIN ONLY) ───
   Total founder mastery over:
   1. Institute Revenue / Fee Ledger + 1-Tap Approve Parent Payment Claims
   2. Live Guardian Absence / Late Arrival Queue
   3. Banana Fuel XP Blasts across an entire Batch (synced to Wallets!)
   4. Live Bulletin Broadcaster to Student & Parent Portals
   5. Instant Direct Student Enrollment Creator */

const chip = (on) => ({
  background: on ? 'rgba(var(--accent-rgb),0.2)' : 'rgba(255,255,255,0.05)',
  border: `1px solid ${on ? 'rgba(var(--accent-rgb),0.5)' : 'rgba(226,236,248,0.14)'}`,
  color: on ? 'var(--accent-light)' : 'rgba(226,236,248,0.75)',
})

export default function WealthBananaConsole() {
  const [students, setStudents] = useState([])
  const [passes, setPasses] = useState([])
  const [pendingPayments, setPendingPayments] = useState([])
  const [absences, setAbsences] = useState([])
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  // Fee ledger filter & inline edit
  const [feeFilter, setFeeFilter] = useState('all') // 'all' | 'due' | 'paid'
  const [editingFeeSid, setEditingFeeSid] = useState(null)
  const [editPaid, setEditPaid] = useState('')
  const [editTotal, setEditTotal] = useState('')

  // Banana power blast state
  const [blastBatch, setBlastBatch] = useState('All')
  const [blastPts, setBlastPts] = useState(25)
  const [blastLabel, setBlastLabel] = useState('Banana Power Bonus 🍌')

  // Bulletin broadcaster
  const [noticeTitle, setNoticeTitle] = useState('')
  const [noticeBody, setNoticeBody] = useState('')

  // Direct Student Creator
  const [showEnroll, setShowEnroll] = useState(false)
  const [newStu, setNewStu] = useState({
    name: '', batch: 'Class 12 foundation', board: 'CBSE', rollNo: '',
    phone: '', fatherName: '', fatherPhone: '', feeTotal: '', feePaid: '',
  })

  const loadAll = async () => {
    setLoading(true)
    try {
      const [sSnap, pSnap, paySnap, absSnap, nSnap] = await Promise.all([
        getDocs(query(collection(db, 'students'), orderBy('name'))),
        getDocs(collection(db, 'passes')),
        getDocs(collectionGroup(db, 'payments')).catch(() => ({ docs: [] })),
        getDocs(collectionGroup(db, 'absences')).catch(() => ({ docs: [] })),
        getDocs(collection(db, 'notices')).catch(() => ({ docs: [] })),
      ])
      setStudents(sSnap.docs.map((d) => ({ id: d.id, ...d.data() })))
      setPasses(pSnap.docs.map((d) => d.data()))
      setPendingPayments(
        paySnap.docs
          .map((d) => ({ id: d.id, ref: d.ref, sid: d.ref.parent.parent?.id || '', ...d.data() }))
          .filter((x) => x.status !== 'approved' && x.status !== 'dismissed'),
      )
      setAbsences(
        absSnap.docs
          .map((d) => ({ id: d.id, ref: d.ref, sid: d.ref.parent.parent?.id || '', ...d.data() }))
          .filter((x) => x.status !== 'seen')
          .slice(0, 12),
      )
      setNotices(
        nSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''))),
      )
    } catch (e) {
      console.error(e)
      toast.error('Admin Wealth Desk requires Firebase Admin sign-in')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  const wealth = useMemo(() => {
    let total = 0, paid = 0, totalXp = 0
    for (const s of students) {
      total += Number(s.feeTotal) || 0
      paid += Number(s.feePaid) || 0
      totalXp += Number(s.xp) || 0
    }
    const due = Math.max(0, total - paid)
    const rate = total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : 0
    return { total, paid, due, rate, totalXp }
  }, [students])

  const batches = useMemo(
    () => Array.from(new Set(students.map((s) => s.batch || s.classGroup).filter(Boolean))).sort(),
    [students],
  )

  const filteredFeeStudents = useMemo(() => {
    return students.filter((s) => {
      const due = Math.max(0, (Number(s.feeTotal) || 0) - (Number(s.feePaid) || 0))
      if (feeFilter === 'due') return due > 0
      if (feeFilter === 'paid') return (Number(s.feeTotal) || 0) > 0 && due === 0
      return true
    })
  }, [students, feeFilter])

  const saveQuickFee = async (s) => {
    setBusy(true)
    try {
      const fPaid = Math.max(0, Number(editPaid) || 0)
      const fTotal = Math.max(0, Number(editTotal) || 0)
      await updateDoc(doc(db, 'students', s.id), { feePaid: fPaid, feeTotal: fTotal })
      setStudents((prev) => prev.map((x) => (x.id === s.id ? { ...x, feePaid: fPaid, feeTotal: fTotal } : x)))
      setEditingFeeSid(null)
      sfxChime()
      toast.success(`Updated fee ledger for ${s.name}`)
    } catch {
      toast.error('Could not update student fee')
    } finally {
      setBusy(false)
    }
  }

  const approveClaim = async (claim) => {
    if (!claim.sid || !claim.ref) return
    setBusy(true)
    try {
      const amt = Math.max(0, Number(claim.amount) || 0)
      await updateDoc(claim.ref, { status: 'approved', approvedAt: new Date().toISOString() })
      await updateDoc(doc(db, 'students', claim.sid), { feePaid: increment(amt) })
      setStudents((prev) => prev.map((s) => (s.id === claim.sid ? { ...s, feePaid: (Number(s.feePaid) || 0) + amt } : s)))
      setPendingPayments((prev) => prev.filter((p) => p.id !== claim.id))
      sfxBanana()
      toast.success(`Approved ${rupees(amt)} from ${claim.studentName || 'Parent'}! 💰`)
    } catch {
      toast.error('Failed to approve payment claim')
    } finally {
      setBusy(false)
    }
  }

  const dismissClaim = async (claim) => {
    try {
      await updateDoc(claim.ref, { status: 'dismissed' })
      setPendingPayments((prev) => prev.filter((p) => p.id !== claim.id))
    } catch {}
  }

  const markAbsenceSeen = async (ab) => {
    try {
      await updateDoc(ab.ref, { status: 'seen' })
      setAbsences((prev) => prev.filter((a) => a.id !== ab.id))
      sfxBoing()
    } catch {}
  }

  const runBananaBlast = async () => {
    const targets = students.filter((s) => blastBatch === 'All' || (s.batch || s.classGroup) === blastBatch)
    if (!targets.length) return toast.error('No students in selected batch')
    setBusy(true)
    try {
      const pts = Math.max(1, Number(blastPts) || 25)
      const item = { ...(EARN.find((x) => x.k === 'streak') || {}), k: 'banana', label: blastLabel.trim() || 'Banana Power Bonus', pts }
      const updatedMap = new Map()
      for (const s of targets) {
        await updateDoc(doc(db, 'students', s.id), { xp: increment(pts) }).catch(() => {})
        const res = await awardStudentPoints(s.id, passes, item).catch(() => [])
        res.forEach((p) => updatedMap.set(p.code, p))
      }
      if (updatedMap.size) {
        setPasses((prev) => prev.map((p) => updatedMap.get(p.code) || p))
      }
      setStudents((prev) => prev.map((s) => (targets.some((t) => t.id === s.id) ? { ...s, xp: (Number(s.xp) || 0) + pts } : s)))
      sfxBanana()
      toast.success(`🍌 Banana Blasted +${pts} pts to ${targets.length} students & synced Wallets!`)
    } catch {
      toast.error('Could not blast batch points')
    } finally {
      setBusy(false)
    }
  }

  const publishNotice = async (e) => {
    e.preventDefault()
    if (!noticeBody.trim()) return toast.error('Write announcement message first')
    setBusy(true)
    try {
      const payload = {
        title: noticeTitle.trim() || 'Important Update',
        body: noticeBody.trim(),
        author: 'Surinder Sir',
        createdAt: new Date().toISOString(),
      }
      const ref = await addDoc(collection(db, 'notices'), payload)
      setNotices((prev) => [{ id: ref.id, ...payload }, ...prev])
      setNoticeTitle('')
      setNoticeBody('')
      sfxChime()
      toast.success('Broadcast live on all Student & Parent Portals! 📢')
    } catch {
      toast.error('Failed to publish notice')
    } finally {
      setBusy(false)
    }
  }

  const removeNotice = async (id) => {
    try {
      await deleteDoc(doc(db, 'notices', id))
      setNotices((prev) => prev.filter((n) => n.id !== id))
    } catch {}
  }

  const createDirectStudent = async (e) => {
    e.preventDefault()
    if (!newStu.name.trim()) return toast.error('Student name required')
    setBusy(true)
    try {
      const payload = {
        name: newStu.name.trim(),
        batch: newStu.batch.trim(),
        classGroup: newStu.batch.trim(),
        board: newStu.board.trim() || 'CBSE',
        rollNo: newStu.rollNo.trim(),
        phone: newStu.phone.trim(),
        fatherName: newStu.fatherName.trim(),
        fatherPhone: newStu.fatherPhone.trim(),
        feeTotal: Number(newStu.feeTotal) || 0,
        feePaid: Number(newStu.feePaid) || 0,
        xp: 50,
        streak: 1,
        createdAt: new Date().toISOString(),
      }
      const ref = await addDoc(collection(db, 'students'), payload)
      setStudents((prev) => [...prev, { id: ref.id, ...payload }].sort((a, b) => a.name.localeCompare(b.name)))
      setNewStu({ name: '', batch: 'Class 12 foundation', board: 'CBSE', rollNo: '', phone: '', fatherName: '', fatherPhone: '', feeTotal: '', feePaid: '' })
      setShowEnroll(false)
      sfxBanana()
      toast.success(`Enrolled ${payload.name}! Issue passes & logins inside Passes tab ✓`)
    } catch {
      toast.error('Could not add student')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-5 min-w-0">
      {/* Header Mascot */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border border-[rgba(250,204,21,0.4)]">
        <LabBuddy
          mood="wealth"
          size={66}
          line={`BOSS COMMAND! ₹${wealth.paid.toLocaleString('en-IN')} collected (${wealth.rate}%) · ${students.length} Scholars Powered with 🍌`}
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { sfxBoing(); setShowEnroll((v) => !v) }}
            className="text-xs px-3.5 py-2.5 rounded-xl font-bold"
            style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
          >
            {showEnroll ? '✕ Close Form' : '+ Enroll New Student'}
          </button>
          <button type="button" onClick={loadAll} className="text-xs px-3 py-2.5 rounded-xl font-semibold bg-white/10 text-white border border-white/15">
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* Quick Enroll Direct Student Drawer */}
      {showEnroll && (
        <form onSubmit={createDirectStudent} className="glass-card rounded-2xl p-4 sm:p-5 space-y-3 border border-amber-400/45">
          <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            Enroll New Student Directly
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input value={newStu.name} onChange={(e) => setNewStu((p) => ({ ...p, name: e.target.value }))} placeholder="Full Name *" required className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input value={newStu.batch} onChange={(e) => setNewStu((p) => ({ ...p, batch: e.target.value }))} placeholder="Batch (e.g. Class 12 PCM)" className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input value={newStu.rollNo} onChange={(e) => setNewStu((p) => ({ ...p, rollNo: e.target.value }))} placeholder="Roll No." className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input value={newStu.phone} onChange={(e) => setNewStu((p) => ({ ...p, phone: e.target.value }))} placeholder="Student Phone" className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input value={newStu.fatherName} onChange={(e) => setNewStu((p) => ({ ...p, fatherName: e.target.value }))} placeholder="Parent Name" className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input value={newStu.fatherPhone} onChange={(e) => setNewStu((p) => ({ ...p, fatherPhone: e.target.value }))} placeholder="Parent WhatsApp Phone" className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input type="number" value={newStu.feeTotal} onChange={(e) => setNewStu((p) => ({ ...p, feeTotal: e.target.value }))} placeholder="Total Agreed Fee ₹" className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input type="number" value={newStu.feePaid} onChange={(e) => setNewStu((p) => ({ ...p, feePaid: e.target.value }))} placeholder="Fee Paid So Far ₹" className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <button type="submit" disabled={busy} className="rounded-xl px-4 py-2 text-sm font-bold disabled:opacity-50" style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}>
              {busy ? 'Adding…' : '✓ Create Record'}
            </button>
          </div>
        </form>
      )}

      {/* Wealth KPI Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          ['Total Fee Booked', rupees(wealth.total), `${students.length} enrolled`, '#FAE6A2'],
          ['Collected Wealth', rupees(wealth.paid), `${wealth.rate}% collected`, '#4ADE80'],
          ['Pending Balance Due', rupees(wealth.due), '1-tap reminders below', '#FCA5A5'],
          ['Institute Banana XP', `${wealth.totalXp.toLocaleString('en-IN')} 🍌`, 'Student & Pass economy', '#FACC15'],
        ].map(([lbl, big, sub, clr]) => (
          <div key={lbl} className="glass-card rounded-2xl p-4 space-y-1">
            <div className="text-[11px] uppercase tracking-wider text-gray-400">{lbl}</div>
            <div className="text-xl sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: clr }}>{big}</div>
            <div className="text-[11px] text-gray-400">{sub}</div>
          </div>
        ))}
      </div>

      {/* Pending Parent Payment Claims & Late/Absence Alerts */}
      {(pendingPayments.length > 0 || absences.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {pendingPayments.length > 0 && (
            <section className="glass-card rounded-2xl p-4 space-y-2.5 border border-emerald-400/35">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
                💳 Parent Payment Claims ({pendingPayments.length})
              </h3>
              {pendingPayments.map((c) => (
                <div key={c.id} className="rounded-xl p-3 bg-black/35 border border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">{c.studentName || c.sid} · {rupees(c.amount)}</div>
                    <div className="text-xs text-gray-400">{c.note}</div>
                  </div>
                  <div className="flex gap-1.5">
                    <button type="button" disabled={busy} onClick={() => approveClaim(c)} className="text-xs px-3 py-1.5 rounded-lg font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/50">
                      ✓ Approve &amp; Credit
                    </button>
                    <button type="button" onClick={() => dismissClaim(c)} className="text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-gray-300">
                      Dismiss
                    </button>
                  </div>
                </div>
              ))}
            </section>
          )}

          {absences.length > 0 && (
            <section className="glass-card rounded-2xl p-4 space-y-2.5 border border-amber-400/35">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
                📩 Parent/Student Late &amp; Leave Notes ({absences.length})
              </h3>
              {absences.map((ab) => (
                <div key={ab.id} className="rounded-xl p-3 bg-black/35 border border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">{ab.studentName || ab.sid}</div>
                    <div className="text-xs text-gray-300">{ab.reason}</div>
                  </div>
                  <button type="button" onClick={() => markAbsenceSeen(ab)} className="text-xs px-3 py-1.5 rounded-lg font-semibold bg-white/10 text-white">
                    ✓ Mark Seen
                  </button>
                </div>
              ))}
            </section>
          )}
        </div>
      )}

      {/* Banana Power Blast + Institute Bulletin Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Banana Fuel Batch Power Blaster */}
        <section className="glass-card rounded-2xl p-4 sm:p-5 space-y-3 border border-amber-400/35">
          <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            🍌 Banana Fuel &amp; Batch Wallet Blaster
          </h3>
          <p className="text-xs text-gray-400">
            Award bonus Vision Points &amp; Banana Fuel across a whole batch in one click (live syncs Apple &amp; Google Wallets).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <select value={blastBatch} onChange={(e) => setBlastBatch(e.target.value)} className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15">
              <option value="All">All Students ({students.length})</option>
              {batches.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <input type="number" min="1" max="500" value={blastPts} onChange={(e) => setBlastPts(e.target.value)} placeholder="Points (+25)" className="rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <input value={blastLabel} onChange={(e) => setBlastLabel(e.target.value)} placeholder="Reason on Wallet & Pass log" className="sm:col-span-2 rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={runBananaBlast}
            className="w-full py-2.5 rounded-xl text-sm font-black disabled:opacity-50"
            style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
          >
            {busy ? 'Blasting…' : `🍌 Blast +${blastPts} Pts to ${blastBatch}`}
          </button>
        </section>

        {/* Institute Bulletin Broadcaster */}
        <section className="glass-card rounded-2xl p-4 sm:p-5 space-y-3 border border-sky-400/30">
          <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            📢 Broadcast Bulletin to Student &amp; Parent Portals
          </h3>
          <form onSubmit={publishNotice} className="space-y-2">
            <input value={noticeTitle} onChange={(e) => setNoticeTitle(e.target.value)} placeholder="Title (e.g. Sunday Mega Mock at 9 AM)" className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
            <textarea rows={2} value={noticeBody} onChange={(e) => setNoticeBody(e.target.value)} placeholder="Message visible immediately to all Students & Parents…" className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15 resize-none" />
            <button type="submit" disabled={busy} className="w-full py-2.5 rounded-xl text-sm font-bold disabled:opacity-50" style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}>
              📢 Publish Live Notice
            </button>
          </form>
          {notices.length > 0 && (
            <div className="space-y-1.5 pt-1 max-h-28 overflow-y-auto">
              {notices.map((n) => (
                <div key={n.id} className="flex items-center justify-between gap-2 text-xs bg-black/30 px-2.5 py-1.5 rounded-lg">
                  <span className="text-gray-200 truncate"><b>{n.title}:</b> {n.body}</span>
                  <button type="button" onClick={() => removeNotice(n.id)} className="text-red-400 shrink-0">🗑</button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Full Student Wealth & Fee Ledger */}
      <section className="glass-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            💰 Institute Fee Ledger ({filteredFeeStudents.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[['all', 'All'], ['due', 'Due Pending'], ['paid', 'Cleared']].map(([k, lbl]) => (
              <button key={k} type="button" onClick={() => setFeeFilter(k)} className="text-xs px-3 py-1 rounded-lg font-semibold" style={chip(feeFilter === k)}>
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-sm text-gray-400">Loading treasury…</div>
        ) : (
          <div className="space-y-2">
            {filteredFeeStudents.map((s) => {
              const fTotal = Number(s.feeTotal) || 0
              const fPaid = Number(s.feePaid) || 0
              const fDue = Math.max(0, fTotal - fPaid)
              const editing = editingFeeSid === s.id
              const rank = tierOf(s.xp || 0)
              return (
                <div key={s.id} className="rounded-xl p-3 bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white flex flex-wrap items-center gap-2">
                        <span>{s.name}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-amber-300">🍌 {s.xp || 0} ({rank.tier.name})</span>
                      </div>
                      <div className="text-xs text-gray-400">{[s.batch || s.classGroup, s.fatherName && `Parent: ${s.fatherName}`].filter(Boolean).join(' · ')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold" style={{ color: fDue > 0 ? '#FCA5A5' : '#4ADE80' }}>
                        {rupees(fPaid)} / {rupees(fTotal)}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        {fDue > 0 ? `Due: ${rupees(fDue)}` : fTotal > 0 ? '✓ Fully Paid' : 'Fee not set'}
                      </div>
                    </div>
                  </div>

                  {editing ? (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <input type="number" value={editPaid} onChange={(e) => setEditPaid(e.target.value)} placeholder="Paid ₹" className="w-28 rounded-lg px-2.5 py-1.5 text-xs text-white bg-[#091529] border border-white/20" />
                      <input type="number" value={editTotal} onChange={(e) => setEditTotal(e.target.value)} placeholder="Total ₹" className="w-28 rounded-lg px-2.5 py-1.5 text-xs text-white bg-[#091529] border border-white/20" />
                      <button type="button" disabled={busy} onClick={() => saveQuickFee(s)} className="text-xs px-3 py-1.5 rounded-lg font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/50">
                        ✓ Save
                      </button>
                      <button type="button" onClick={() => setEditingFeeSid(null)} className="text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-gray-300">
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => { setEditingFeeSid(s.id); setEditPaid(String(fPaid)); setEditTotal(String(fTotal)) }}
                        className="text-xs px-2.5 py-1 rounded-lg font-semibold bg-white/10 text-white"
                      >
                        ✏ Edit Fee
                      </button>
                      {fDue > 0 && (
                        <a
                          href={waHref(
                            s.fatherPhone || s.parentPhone || s.phone,
                            `Namaste ${s.fatherName ? `${s.fatherName.split(' ')[0]} ji` : 'Parent'}! Gentle fee update for *${s.name}* (${s.batch || 'Vision Success'}): Paid ${rupees(fPaid)} of ${rupees(fTotal)}. Remaining balance: *${rupees(fDue)}*. View ledger & receipts anytime on https://visionsuccessuna.com/portal`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs px-2.5 py-1 rounded-lg font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                        >
                          💬 WhatsApp Fee Reminder
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
