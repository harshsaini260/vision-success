'use client'

import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { NOTE_CATALOG_INDEX, NOTE_CLASSES, NOTE_STREAMS } from '@/lib/notes/noteIndex'
import { SITE } from '@/lib/site'
import { waHref } from '@/components/pass/passAdminUtils'
import {
  deleteStudentCompletely,
  generateReadablePassword,
  issuePortalCredential,
  revokePortalCredential,
  sendCredentialReset,
  suggestLoginId,
} from '@/components/pass/studentLifecycle'

const PORTAL_URL = `${SITE?.url || 'https://visionsuccessuna.com'}/portal`

/* Modal inside PassesAdmin for managing ONE student completely:
   1. Issue Student & Parent Login IDs + Passwords (without logging Admin out!)
   2. Choose EXACT Handwritten Notes each student is allowed to see
   3. Permanently remove a student & all their linked records if they quit */
export default function StudentControlModal({ student, customNotes = [], onClose, onStudentUpdated, onStudentDeleted }) {
  const [tab, setTab] = useState('logins') // 'logins' | 'notes' | 'wealth' | 'delete'
  const [busy, setBusy] = useState(false)

  // Wealth / Fees & Power quick-edit state
  const [feeTotal, setFeeTotal] = useState(String(student.feeTotal ?? ''))
  const [feePaid, setFeePaid] = useState(String(student.feePaid ?? ''))
  const [xpVal, setXpVal] = useState(String(student.xp ?? 0))
  const [streakVal, setStreakVal] = useState(String(student.streak ?? 0))
  const [batchVal, setBatchVal] = useState(student.batch || student.classGroup || '')
  const [rollVal, setRollVal] = useState(student.rollNo || '')
  const [fatherPhoneVal, setFatherPhoneVal] = useState(student.fatherPhone || '')
  const [teacherNoteVal, setTeacherNoteVal] = useState(student.teacherNote || '')

  // Login provisioning state
  const [role, setRole] = useState('student')
  const [loginInput, setLoginInput] = useState(() => suggestLoginId(student, 'student'))
  const [password, setPassword] = useState(() => generateReadablePassword('VS'))
  const [issuedCred, setIssuedCred] = useState(null)

  // Handwritten Notes access state
  const allNotes = useMemo(() => [...NOTE_CATALOG_INDEX, ...customNotes], [customNotes])
  const [noteClass, setNoteClass] = useState(student.noteClass || '')
  const [noteStream, setNoteStream] = useState(student.noteStream || 'PCMB')
  const [noteAccessMode, setNoteAccessMode] = useState(student.noteAccessMode || 'auto')
  const [noteMatrix, setNoteMatrix] = useState(student.noteMatrix || {})
  const [noteFilterClass, setNoteFilterClass] = useState('All')

  // Full deletion confirmation
  const firstWord = String(student.name || '').trim().split(/\s+/)[0] || 'DELETE'
  const [confirmText, setConfirmText] = useState('')

  const switchRole = (r) => {
    setRole(r)
    setIssuedCred(null)
    setLoginInput(suggestLoginId(student, r))
    setPassword(generateReadablePassword(r === 'parent' ? 'VSP' : 'VS'))
  }

  const handleIssueLogin = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const created = await issuePortalCredential({ student, role, loginInput, password })
      setIssuedCred(created)
      onStudentUpdated({
        ...student,
        [role === 'parent' ? 'parentAccount' : 'studentAccount']: {
          uid: created.uid,
          id: created.id,
          email: created.email,
          createdAt: created.createdAt,
        },
      })
      toast.success(`${role === 'parent' ? 'Parent' : 'Student'} login created!`)
    } catch (err) {
      console.error(err)
      const msg = err?.code === 'auth/email-already-in-use'
        ? 'That Login ID/Email already exists. Try adding a number like .2 or send a reset link.'
        : err?.message || 'Could not issue login'
      toast.error(msg)
    } finally {
      setBusy(false)
    }
  }

  const handleRevoke = async (targetRole, account) => {
    if (!account?.uid) return
    setBusy(true)
    try {
      await revokePortalCredential({ studentId: student.id, role: targetRole, uid: account.uid })
      onStudentUpdated({
        ...student,
        [targetRole === 'parent' ? 'parentAccount' : 'studentAccount']: null,
      })
      toast.success(`${targetRole === 'parent' ? 'Parent' : 'Student'} login revoked`)
    } catch {
      toast.error('Could not revoke login')
    } finally {
      setBusy(false)
    }
  }

  const applyPreset = (preset) => {
    setNoteAccessMode('custom')
    const next = {}
    for (const n of allNotes) {
      if (preset === 'all') next[n.id] = true
      else if (preset === 'none') next[n.id] = false
      else if (preset === 'c10') next[n.id] = n.klass === 'Class 10'
      else if (preset === 'c11pcm') next[n.id] = n.klass === 'Class 11' && n.subject !== 'Biology'
      else if (preset === 'c11pcb') next[n.id] = n.klass === 'Class 11' && n.subject !== 'Maths'
      else if (preset === 'c12pcm') next[n.id] = n.klass === 'Class 12' && n.subject !== 'Biology'
      else if (preset === 'c12pcb') next[n.id] = n.klass === 'Class 12' && n.subject !== 'Maths'
    }
    setNoteMatrix(next)
  }

  const toggleNote = (id) => {
    setNoteAccessMode('custom')
    setNoteMatrix((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const saveNotesAccess = async (nc = noteClass, ns = noteStream) => {
    setBusy(true)
    try {
      const payload = { noteClass: nc, noteStream: ns, noteAccessMode, noteMatrix }
      await updateDoc(doc(db, 'students', student.id), payload)
      onStudentUpdated({ ...student, ...payload })
      toast.success(`Handwritten notes updated for ${student.name}`)
    } catch {
      toast.error('Could not save permissions')
    } finally {
      setBusy(false)
    }
  }

  const saveWealthPower = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const payload = {
        feeTotal: Math.max(0, Number(feeTotal) || 0),
        feePaid: Math.max(0, Number(feePaid) || 0),
        xp: Math.max(0, Number(xpVal) || 0),
        streak: Math.max(0, Number(streakVal) || 0),
        batch: batchVal.trim(),
        classGroup: batchVal.trim(),
        rollNo: rollVal.trim(),
        fatherPhone: fatherPhoneVal.trim(),
        teacherNote: teacherNoteVal.trim(),
      }
      await updateDoc(doc(db, 'students', student.id), payload)
      onStudentUpdated({ ...student, ...payload })
      toast.success(`Saved Fees, Banana XP & Profile for ${student.name} ✓`)
    } catch {
      toast.error('Could not update profile')
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = async () => {
    if (confirmText.trim().toLowerCase() !== firstWord.toLowerCase()) {
      return toast.error(`Type "${firstWord}" to confirm removal`)
    }
    setBusy(true)
    try {
      const res = await deleteStudentCompletely(student)
      toast.success(`Removed ${student.name} (${res.removedPasses} passes, ${res.removedUsers} logins, ${res.removedSubdocs} logs deleted)`)
      onStudentDeleted(student.id, res.deletedCodes)
      onClose()
    } catch (err) {
      console.error(err)
      toast.error('Could not completely remove student — ensure signed in with Admin email')
    } finally {
      setBusy(false)
    }
  }

  const credWaMsg = issuedCred
    ? waHref(
        issuedCred.role === 'parent' ? (student.fatherPhone || student.parentPhone || student.phone) : student.phone,
        `Namaste! ${issuedCred.role === 'parent' ? `Parent Portal login for ${student.name}` : `${student.name}'s Student Portal & Handwritten Notes login`} at Vision Success, Una:\n\n• Portal Link: ${PORTAL_URL}\n• Login ID: ${issuedCred.id}\n• Password: ${issuedCred.password}\n\nKeep these credentials safe to check gate timings, teacher remarks, mock scores & Surinder Sir's handwritten notes.`,
      )
    : ''

  const visibleNotes = allNotes.filter((n) => noteFilterClass === 'All' || n.klass === noteFilterClass)

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      style={{ background: 'rgba(6, 14, 27, 0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl p-4 sm:p-6 space-y-4 my-auto max-h-[90vh] overflow-y-auto"
        style={{ background: 'var(--ink-2)', border: '1px solid rgba(var(--accent-rgb), 0.35)', boxShadow: '0 24px 64px rgba(0,0,0,0.75)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold text-white truncate" style={{ fontFamily: 'var(--font-display)' }}>
              {student.name}
            </h3>
            <p className="text-xs text-gray-400">
              {[student.batch || student.classGroup, student.board, student.rollNo && `Roll ${student.rollNo}`].filter(Boolean).join(' · ') || 'Enrolled Student'}
            </p>
          </div>
          <button type="button" onClick={onClose} className="text-xs px-3 py-1.5 rounded-lg bg-white/10 text-gray-200 shrink-0">
            ✕ Close
          </button>
        </div>

        {/* Subtabs */}
        <div className="flex flex-wrap gap-1.5">
          {[
            ['logins', '🔑 Logins'],
            ['notes', '📓 Notes Access'],
            ['wealth', '💰 Fees & Bananas'],
            ['delete', '🗑 Remove'],
          ].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className="text-xs px-3 py-2 rounded-xl font-semibold transition-all"
              style={{
                background: tab === k ? (k === 'delete' ? 'rgba(224,92,66,0.22)' : 'rgba(var(--accent-rgb),0.2)') : 'rgba(255,255,255,0.05)',
                border: `1px solid ${tab === k ? (k === 'delete' ? 'rgba(224,92,66,0.55)' : 'var(--accent)') : 'rgba(255,255,255,0.1)'}`,
                color: tab === k ? (k === 'delete' ? '#FCA5A5' : 'var(--accent-light)') : 'rgba(226,236,248,0.72)',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>

        {tab === 'logins' && (
          <div className="space-y-4">
            {/* Existing accounts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[['student', 'Student Account', student.studentAccount], ['parent', 'Parent Account', student.parentAccount]].map(([rKey, title, acct]) => (
                <div key={rKey} className="rounded-xl p-3 bg-white/[0.04] border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--accent-light)]">{title}</span>
                    {acct ? <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">Active</span> : <span className="text-[10px] text-gray-500">Not issued</span>}
                  </div>
                  {acct ? (
                    <>
                      <div className="text-xs text-white font-mono break-all">ID: {acct.id}</div>
                      <div className="text-[11px] text-gray-400 break-all">{acct.email}</div>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => sendCredentialReset(acct.email).then(() => toast.success('Reset email sent')).catch(() => toast.error('Only works for real emails'))}
                          className="text-[11px] text-gray-300 underline"
                        >
                          Reset Email
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRevoke(rKey, acct)}
                          className="text-[11px] text-red-400 underline ml-auto"
                        >
                          Revoke
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-[11px] text-gray-400">Create a unique ID &amp; password below.</div>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleIssueLogin} className="rounded-xl p-3.5 bg-white/[0.03] border border-white/10 space-y-3">
              <div className="flex gap-2">
                <button type="button" onClick={() => switchRole('student')} className={`text-xs px-3 py-1.5 rounded-lg font-semibold ${role === 'student' ? 'bg-[rgba(var(--accent-rgb),0.22)] text-[var(--accent-light)] border border-[var(--accent)]' : 'bg-white/5 text-gray-400'}`}>
                  🎓 For Student
                </button>
                <button type="button" onClick={() => switchRole('parent')} className={`text-xs px-3 py-1.5 rounded-lg font-semibold ${role === 'parent' ? 'bg-[rgba(var(--accent-rgb),0.22)] text-[var(--accent-light)] border border-[var(--accent)]' : 'bg-white/5 text-gray-400'}`}>
                  👪 For Parent
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="block space-y-1">
                  <span className="text-[11px] uppercase tracking-wider text-gray-400">Unique Login ID or Email</span>
                  <input
                    value={loginInput}
                    onChange={(e) => setLoginInput(e.target.value)}
                    placeholder="e.g. aditi.10 or email@gmail.com"
                    className="w-full rounded-xl px-3 py-2 text-sm text-white"
                    style={{ background: 'rgba(6,14,27,0.78)', border: '1px solid rgba(226,236,248,0.18)' }}
                    required
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] uppercase tracking-wider text-gray-400">Password (min 6 chars)</span>
                  <div className="flex gap-1.5">
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="flex-1 min-w-0 rounded-xl px-3 py-2 text-sm text-white font-mono"
                      style={{ background: 'rgba(6,14,27,0.78)', border: '1px solid rgba(226,236,248,0.18)' }}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setPassword(generateReadablePassword(role === 'parent' ? 'VSP' : 'VS'))}
                      className="text-xs px-2.5 rounded-xl bg-white/10 text-gray-200"
                      title="Generate random password"
                    >
                      🎲
                    </button>
                  </div>
                </label>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full sm:w-auto text-xs sm:text-sm px-5 py-2.5 rounded-xl font-semibold disabled:opacity-50"
                style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
              >
                {busy ? 'Creating login…' : `🔑 Create ${role === 'parent' ? 'Parent' : 'Student'} Login`}
              </button>
            </form>

            {issuedCred && (
              <div className="rounded-xl p-3.5 space-y-2" style={{ background: 'rgba(61,220,132,0.12)', border: '1px solid rgba(61,220,132,0.45)' }}>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  ✓ {issuedCred.role === 'parent' ? 'Parent' : 'Student'} Credentials Ready — Save / Send Now
                </div>
                <div className="text-xs sm:text-sm text-white font-mono space-y-0.5">
                  <div>Portal: {PORTAL_URL}</div>
                  <div>Login ID: <b>{issuedCred.id}</b></div>
                  <div>Password: <b>{issuedCred.password}</b></div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(`Vision Success Portal: ${PORTAL_URL}\nLogin ID: ${issuedCred.id}\nPassword: ${issuedCred.password}`)
                      toast.success('Copied credentials')
                    }}
                    className="text-xs px-3 py-1.5 rounded-lg font-semibold bg-white/15 text-white"
                  >
                    📋 Copy Credentials
                  </button>
                  <a href={credWaMsg} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-lg font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    💬 Send on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'notes' && (
          <div className="space-y-3">
            {/* Simple 1-Tap Class + 4-Subject PCMB Assignment */}
            <div className="rounded-xl p-3 bg-black/35 border border-amber-400/35 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                1-Tap Class &amp; 4-Subject Stream Assignment
              </div>
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-xs text-gray-400 mr-1">Class:</span>
                {[...NOTE_CLASSES, 'All'].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => { setNoteClass(cls); setNoteAccessMode('class'); setNoteMatrix({}) }}
                    className={`text-xs px-3 py-1.5 rounded-lg font-semibold ${noteClass === cls ? 'bg-[rgba(var(--accent-rgb),0.24)] text-[var(--accent-light)] border border-[var(--accent)]' : 'bg-white/5 text-gray-300'}`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-xs text-gray-400 mr-1">Subjects:</span>
                {NOTE_STREAMS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => { setNoteStream(st); setNoteAccessMode('class'); setNoteMatrix({}) }}
                    className={`text-xs px-3 py-1.5 rounded-lg font-semibold ${noteStream === st ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50' : 'bg-white/5 text-gray-300'}`}
                  >
                    {st === 'PCMB' ? 'All 4 (PCMB)' : st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-gray-300">
                Per-Chapter Overrides ({allNotes.length} Chapters):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  ['auto', 'Auto Batch'],
                  ['c12pcm', '12 PCM'],
                  ['c12pcb', '12 PCB'],
                  ['c11pcm', '11 PCM'],
                  ['c11pcb', '11 PCB'],
                  ['c10', 'Class 10'],
                  ['all', 'All'],
                  ['none', 'Clear'],
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      if (k === 'auto') { setNoteAccessMode('auto'); setNoteMatrix({}) }
                      else applyPreset(k)
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.07] text-gray-200 hover:bg-white/15"
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {['All', ...NOTE_CLASSES].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setNoteFilterClass(c)}
                  className={`text-xs px-3 py-1 rounded-full ${noteFilterClass === c ? 'bg-[rgba(var(--accent-rgb),0.22)] text-[var(--accent-light)] border border-[var(--accent)]' : 'bg-white/5 text-gray-400'}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
              {visibleNotes.map((n) => {
                const checked = noteMatrix[n.id] ?? (noteAccessMode === 'auto' ? true : false)
                return (
                  <label key={n.id} className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!checked}
                      onChange={() => toggleNote(n.id)}
                      className="accent-[var(--accent)] w-4 h-4 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white truncate">{n.chapter}</div>
                      <div className="text-[11px] text-gray-400">{n.klass} · {n.subject}</div>
                    </div>
                  </label>
                )
              })}
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={() => saveNotesAccess()}
              className="w-full sm:w-auto text-xs sm:text-sm px-5 py-2.5 rounded-xl font-semibold disabled:opacity-50"
              style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
            >
              {busy ? 'Saving…' : '💾 Save Handwritten Notes Permissions'}
            </button>
          </div>
        )}

        {tab === 'wealth' && (
          <form onSubmit={saveWealthPower} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="block space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-gray-400">Total Agreed Fee (₹)</span>
                <input type="number" value={feeTotal} onChange={(e) => setFeeTotal(e.target.value)} className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-gray-400">Fee Paid So Far (₹)</span>
                <input type="number" value={feePaid} onChange={(e) => setFeePaid(e.target.value)} className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-amber-300">🍌 Vision XP / Bananas</span>
                <input type="number" value={xpVal} onChange={(e) => setXpVal(e.target.value)} className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-amber-400/35" />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-gray-400">Daily App Streak</span>
                <input type="number" value={streakVal} onChange={(e) => setStreakVal(e.target.value)} className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-gray-400">Batch</span>
                <input value={batchVal} onChange={(e) => setBatchVal(e.target.value)} className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-gray-400">Roll No &amp; Parent Phone</span>
                <div className="flex gap-1.5">
                  <input value={rollVal} onChange={(e) => setRollVal(e.target.value)} placeholder="Roll" className="w-24 rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
                  <input value={fatherPhoneVal} onChange={(e) => setFatherPhoneVal(e.target.value)} placeholder="Parent WhatsApp" className="flex-1 min-w-0 rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15" />
                </div>
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-[11px] uppercase tracking-wider text-gray-400">Pinned Surinder Sir Portal Note</span>
              <textarea rows={2} value={teacherNoteVal} onChange={(e) => setTeacherNoteVal(e.target.value)} className="w-full rounded-xl px-3 py-2 text-sm text-white bg-[#091529] border border-white/15 resize-none" />
            </label>
            <button type="submit" disabled={busy} className="w-full sm:w-auto text-xs sm:text-sm px-5 py-2.5 rounded-xl font-bold disabled:opacity-50" style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}>
              {busy ? 'Saving…' : '💾 Save Wealth, XP & Profile'}
            </button>
          </form>
        )}

        {tab === 'delete' && (
          <div className="rounded-xl p-4 space-y-3" style={{ background: 'rgba(224,92,66,0.1)', border: '1px solid rgba(224,92,66,0.42)' }}>
            <div className="text-sm font-semibold text-red-300">Permanently Remove {student.name}</div>
            <p className="text-xs text-gray-300 leading-relaxed">
              This completely deletes the student profile, every attendance record, mock test score, daily comment, Student &amp; Parent Vision Passes, and revokes Student &amp; Parent Portal logins. This cannot be undone.
            </p>
            <label className="block space-y-1">
              <span className="text-[11px] text-red-200">Type <b>{firstWord}</b> to confirm complete removal:</span>
              <input
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={firstWord}
                className="w-full rounded-xl px-3 py-2 text-sm text-white"
                style={{ background: 'rgba(6,14,27,0.85)', border: '1px solid rgba(224,92,66,0.45)' }}
              />
            </label>
            <button
              type="button"
              disabled={busy}
              onClick={handleDelete}
              className="text-xs sm:text-sm px-4 py-2.5 rounded-xl font-semibold bg-red-600 hover:bg-red-500 text-white disabled:opacity-50"
            >
              {busy ? 'Deleting everything…' : `🗑 Permanently Delete ${student.name}`}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
