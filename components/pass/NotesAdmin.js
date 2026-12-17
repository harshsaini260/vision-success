'use client'

import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, setDoc, updateDoc } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'
import { NOTE_CATALOG_INDEX, NOTE_CLASSES, NOTE_STREAMS, NOTE_SUBJECTS } from '@/lib/notes/noteIndex'
import NoteDiagram from '@/components/portal/NoteDiagrams'
import HandwrittenReader from '@/components/portal/HandwrittenReader'

const DIAGRAM_OPTIONS = [
  ['', 'No diagram'],
  ['mirror-lens', 'Concave Mirror Ray Diagram'],
  ['circuit', 'Series-Parallel Ohm Circuit'],
  ['magnet', 'Magnet & Solenoid Field'],
  ['acids', 'pH Scale & 5 Salts'],
  ['carbon', 'Covalent Carbon / Ethanol'],
  ['trig-height', 'Right-Triangle Trig Elevation'],
  ['heart', 'Heart 4-Chamber Circulation'],
  ['synapse', 'Neuron Synapse & Reflex Arc'],
  ['flower-repro', 'Flower Double Fertilisation'],
  ['projectile', 'Parabolic Projectile Trajectory'],
  ['laws-fbd', 'Newton Laws Free-Body Diagram'],
  ['incline-rot', 'Rolling Cylinder on Incline'],
  ['atom-bohr', 'Bohr Atom & de Broglie'],
  ['vsepr', 'VSEPR Hybridisation Shapes'],
  ['enthalpy', 'Exothermic Activation Profile'],
  ['parabola', 'Parabola Focus & Directrix'],
  ['cell-cycle', 'Mitosis & Cell Cycle'],
  ['electrostatics', 'Gauss Law & Dielectric Capacitor'],
  ['wheatstone', 'Balanced Wheatstone Bridge'],
  ['prism-ydse', 'Prism Deviation & YDSE'],
  ['modern-photo', 'Photoelectric Effect Diagram'],
  ['galvanic', 'Galvanic Daniell Cell'],
  ['kinetics-cat', 'Catalyst Activation Energy'],
  ['organic-arrows', 'Aldol Curved-Arrow Mechanism'],
  ['calculus-int', 'Integral Area & Tangent Curve'],
  ['vectors-3d', '3D Skew Lines Distance'],
  ['matrices', 'Matrices AX = B System'],
  ['dna-fork', 'DNA Replication Fork'],
  ['antibody', 'Antibody H₂L₂ Structure'],
  ['biotech-pcr', 'PCR Cycle & pBR322 Plasmid'],
  ['organic-highway', 'Connected Organic Superhighway'],
  ['sn1-sn2-flip', 'SN1 vs SN2 Mechanism Flip'],
  ['benzene-eas', 'Benzene Ortho/Para vs Meta EAS'],
  ['acid-saponify', 'Esterification & Saponification Micelle'],
]

export default function NotesAdminTab() {
  const [students, setStudents] = useState([])
  const [customNotes, setCustomNotes] = useState([])
  const [config, setConfig] = useState({ rules: {} })
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState('')
  const [filterClass, setFilterClass] = useState('All')
  const [filterSubject, setFilterSubject] = useState('All')
  const [previewMode, setPreviewMode] = useState(false)
  const [serverFullNotes, setServerFullNotes] = useState([])
  const [serverPyqPapers, setServerPyqPapers] = useState([])
  const [showComposer, setShowComposer] = useState(false)
  const [stuSearch, setStuSearch] = useState('')

  const assignStudentNotes = async (stu, nextClass, nextStream) => {
    const nc = nextClass ?? stu.noteClass ?? 'Class 12'
    const ns = nextStream ?? stu.noteStream ?? 'PCMB'
    setSavingId(stu.id)
    try {
      const payload = { noteClass: nc, noteStream: ns, noteAccessMode: 'class', noteMatrix: {} }
      await updateDoc(doc(db, 'students', stu.id), payload)
      setStudents((prev) => prev.map((x) => (x.id === stu.id ? { ...x, ...payload } : x)))
      toast.success(`${stu.name} → ${nc} (${ns}) Notes Unlocked ✓`)
    } catch {
      toast.error('Could not save student class selection')
    } finally {
      setSavingId('')
    }
  }

  // New note form state
  const [klass, setKlass] = useState('Class 12')
  const [subject, setSubject] = useState('Physics')
  const [chapter, setChapter] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [diagramKey, setDiagramKey] = useState('electrostatics')
  const [bodyLines, setBodyLines] = useState('')
  const [boxTitle, setBoxTitle] = useState('Surinder Sir Exam Tip ★')
  const [boxText, setBoxText] = useState('')
  const [formula, setFormula] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    ;(async () => {
      try {
        const [ss, ns, cf] = await Promise.all([
          getDocs(collection(db, 'students')),
          getDocs(collection(db, 'notes')),
          getDoc(doc(db, 'config', 'handwrittenNotes')),
        ])
        setStudents(ss.docs.map((d) => ({ id: d.id, ...d.data() })).filter((s) => s.name).sort((a, b) => a.name.localeCompare(b.name)))
        setCustomNotes(ns.docs.map((d) => ({ id: d.id, isCustom: true, ...d.data() })))
        if (cf.exists()) setConfig(cf.data() || { rules: {} })
      } catch (e) {
        console.error(e)
        toast.error('Sign in with Firebase Admin email to manage handwritten notes')
      }
      setLoading(false)
    })()
  }, [])

  const allNotes = useMemo(() => [...NOTE_CATALOG_INDEX, ...customNotes], [customNotes])
  const filtered = useMemo(() => allNotes.filter((n) => (
    (filterClass === 'All' || n.klass === filterClass) &&
    (filterSubject === 'All' || n.subject === filterSubject)
  )), [allNotes, filterClass, filterSubject])
  const previewFiltered = useMemo(() => {
    const source = serverFullNotes.length > 0 ? serverFullNotes : allNotes
    return source.filter((n) => (
      (filterClass === 'All' || n.klass === filterClass) &&
      (filterSubject === 'All' || n.subject === filterSubject)
    ))
  }, [serverFullNotes, allNotes, filterClass, filterSubject])

  useEffect(() => {
    if (!previewMode || serverFullNotes.length > 0) return
    ;(async () => {
      try {
        const token = await auth.currentUser?.getIdToken()
        if (!token) return
        const res = await fetch('/api/notes', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
        const j = await res.json()
        if (res.ok && Array.isArray(j.notes)) {
          setServerFullNotes(j.notes)
          if (Array.isArray(j.pyqPapers)) setServerPyqPapers(j.pyqPapers)
        }
      } catch {}
    })()
  }, [previewMode, serverFullNotes.length])

  const saveRule = async (noteId, ruleObj) => {
    setSavingId(noteId)
    const nextConfig = {
      ...config,
      rules: { ...(config.rules || {}), [noteId]: ruleObj },
    }
    try {
      await setDoc(doc(db, 'config', 'handwrittenNotes'), nextConfig, { merge: true })
      setConfig(nextConfig)
      toast.success('Visibility updated')
    } catch {
      toast.error('Could not save visibility rule')
    } finally {
      setSavingId('')
    }
  }

  const toggleStudentInRule = (noteId, sid) => {
    const cur = config.rules?.[noteId] || { mode: 'selected', studentIds: [] }
    const ids = new Set(cur.studentIds || [])
    if (ids.has(sid)) ids.delete(sid)
    else ids.add(sid)
    saveRule(noteId, { mode: 'selected', studentIds: Array.from(ids) })
  }

  const createNote = async (e) => {
    e.preventDefault()
    if (!chapter.trim() || !bodyLines.trim()) return toast.error('Enter chapter title and handwritten points')
    setCreating(true)
    try {
      const payload = {
        klass,
        subject,
        chapter: chapter.trim(),
        subtitle: subtitle.trim(),
        tag: `${klass} · Custom Note`,
        author: 'Surinder Sir',
        diagramKey,
        diagramCaption: DIAGRAM_OPTIONS.find(([k]) => k === diagramKey)?.[1] || '',
        pages: [{
          heading: chapter.trim(),
          body: bodyLines.split('\n').map((l) => l.trim()).filter(Boolean),
          ...(boxText.trim() ? { boxTitle: boxTitle.trim() || 'Important Tip', boxText: boxText.trim() } : {}),
          ...(formula.trim() ? { formula: formula.trim() } : {}),
        }],
        createdAt: new Date().toISOString(),
      }
      const ref = await addDoc(collection(db, 'notes'), payload)
      setCustomNotes((prev) => [{ id: ref.id, isCustom: true, ...payload }, ...prev])
      setChapter('')
      setSubtitle('')
      setBodyLines('')
      setBoxText('')
      setFormula('')
      setShowComposer(false)
      toast.success('Handwritten notebook chapter published!')
    } catch (err) {
      console.error(err)
      toast.error('Could not save note')
    } finally {
      setCreating(false)
    }
  }

  const removeCustomNote = async (id) => {
    try {
      await deleteDoc(doc(db, 'notes', id))
      setCustomNotes((prev) => prev.filter((n) => n.id !== id))
      toast.success('Note deleted')
    } catch {
      toast.error('Could not delete note')
    }
  }

  if (loading) return <div className="py-12 text-center text-gray-400">Loading handwritten notes engine…</div>

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            Surinder Sir&apos;s Handwritten Notes Engine ({allNotes.length} Chapters)
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Class 10–12 PCM &amp; PCB notebooks with fountain-pen diagrams. Control global or individual student access.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode((v) => !v)}
            className="text-xs px-3 py-2 rounded-xl font-semibold bg-white/10 text-white"
          >
            {previewMode ? '⚙ Manage Access Rules' : '👁 Preview Student Notebook'}
          </button>
          <button
            type="button"
            onClick={() => setShowComposer((v) => !v)}
            className="text-xs sm:text-sm px-4 py-2 rounded-xl font-semibold"
            style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}
          >
            {showComposer ? '✕ Close Author' : '✍ Write New Handwritten Note'}
          </button>
        </div>
      </div>

      {/* Super-Simple Per-Student Class (10/11/12) + 4-Subject PCMB Selector */}
      <section className="glass-card rounded-2xl p-4 sm:p-5 space-y-3 border border-[rgba(var(--accent-rgb),0.32)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              ⚡ Quick Student Class &amp; 4-Subject PCMB Assigner ({students.length})
            </h3>
            <p className="text-xs text-gray-400">
              Select which Class (10, 11, 12) and Stream (PCMB, PCM, PCB) each student sees inside their Portal in 1 click.
            </p>
          </div>
          <input
            value={stuSearch}
            onChange={(e) => setStuSearch(e.target.value)}
            placeholder="Filter student…"
            className="rounded-xl px-3 py-1.5 text-xs sm:text-sm text-white bg-[#091529] border border-white/15"
          />
        </div>
        <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
          {students
            .filter((s) => !stuSearch.trim() || `${s.name} ${s.batch || ''}`.toLowerCase().includes(stuSearch.trim().toLowerCase()))
            .map((s) => (
              <div key={s.id} className="rounded-xl p-2.5 bg-black/30 border border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{s.name}</div>
                  <div className="text-[11px] text-gray-400">
                    {s.noteClass ? `Unlocked: ${s.noteClass} · ${s.noteStream || 'PCMB'}` : `Auto batch: ${s.batch || 'All'}`}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  {[...NOTE_CLASSES, 'All'].map((c) => {
                    const active = s.noteClass === c
                    return (
                      <button
                        key={c}
                        type="button"
                        disabled={savingId === s.id}
                        onClick={() => assignStudentNotes(s, c, s.noteStream || 'PCMB')}
                        className="text-[11px] px-2.5 py-1 rounded-lg font-semibold"
                        style={{
                          background: active ? 'rgba(var(--accent-rgb),0.26)' : 'rgba(255,255,255,0.06)',
                          border: `1px solid ${active ? 'var(--accent)' : 'rgba(226,236,248,0.14)'}`,
                          color: active ? 'var(--accent-light)' : 'rgba(226,236,248,0.75)',
                        }}
                      >
                        {c.replace('Class ', '')}
                      </button>
                    )
                  })}
                  <span className="text-gray-600 mx-0.5">|</span>
                  {NOTE_STREAMS.map((st) => {
                    const active = (s.noteStream || 'PCMB') === st && !!s.noteClass
                    return (
                      <button
                        key={st}
                        type="button"
                        disabled={savingId === s.id}
                        onClick={() => assignStudentNotes(s, s.noteClass || 'Class 12', st)}
                        className="text-[11px] px-2 py-1 rounded-lg font-semibold"
                        style={{
                          background: active ? 'rgba(61,220,132,0.2)' : 'rgba(255,255,255,0.05)',
                          border: `1px solid ${active ? 'rgba(61,220,132,0.5)' : 'rgba(226,236,248,0.14)'}`,
                          color: active ? '#86EFAC' : 'rgba(226,236,248,0.68)',
                        }}
                      >
                        {st}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
        </div>
      </section>

      {showComposer && (
        <form onSubmit={createNote} className="glass-card rounded-2xl p-4 sm:p-5 space-y-3 border border-[rgba(var(--accent-rgb),0.45)]">
          <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            Author Custom Handwritten Note (Renders in Surinder Sir’s Own Font)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select value={klass} onChange={(e) => setKlass(e.target.value)} className="rounded-xl px-3 py-2 text-sm text-white" style={{ background: 'rgba(6,14,27,0.85)', border: '1px solid rgba(226,236,248,0.16)' }}>
              {NOTE_CLASSES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-xl px-3 py-2 text-sm text-white" style={{ background: 'rgba(6,14,27,0.85)', border: '1px solid rgba(226,236,248,0.16)' }}>
              {NOTE_SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={diagramKey} onChange={(e) => setDiagramKey(e.target.value)} className="rounded-xl px-3 py-2 text-sm text-white" style={{ background: 'rgba(6,14,27,0.85)', border: '1px solid rgba(226,236,248,0.16)' }}>
              {DIAGRAM_OPTIONS.map(([k, lbl]) => <option key={k} value={k}>{lbl}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input value={chapter} onChange={(e) => setChapter(e.target.value)} placeholder="Chapter title (e.g. Moving Charges & Magnetism)" className="rounded-xl px-3 py-2 text-sm text-white" style={{ background: 'rgba(6,14,27,0.75)', border: '1px solid rgba(226,236,248,0.16)' }} required />
            <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Key topics subtitle" className="rounded-xl px-3 py-2 text-sm text-white" style={{ background: 'rgba(6,14,27,0.75)', border: '1px solid rgba(226,236,248,0.16)' }} />
          </div>

          <textarea
            rows={4}
            value={bodyLines}
            onChange={(e) => setBodyLines(e.target.value)}
            placeholder="Write key derivations & concepts (one bullet line per Enter)…"
            className="w-full rounded-xl px-3 py-2 text-sm text-white"
            style={{ background: 'rgba(6,14,27,0.75)', border: '1px solid rgba(226,236,248,0.16)' }}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input value={boxText} onChange={(e) => setBoxText(e.target.value)} placeholder="Red Exam Trap / Board Tip (optional)" className="rounded-xl px-3 py-2 text-sm text-white" style={{ background: 'rgba(6,14,27,0.75)', border: '1px solid rgba(226,236,248,0.16)' }} />
            <input value={formula} onChange={(e) => setFormula(e.target.value)} placeholder="Highlighted Formula Box (optional)" className="rounded-xl px-3 py-2 text-sm text-white" style={{ background: 'rgba(6,14,27,0.75)', border: '1px solid rgba(226,236,248,0.16)' }} />
          </div>

          {diagramKey && (
            <div className="max-w-sm rounded-xl p-2 bg-[#FDF9EC]">
              <NoteDiagram diagramKey={diagramKey} caption="Diagram preview" />
            </div>
          )}

          <button type="submit" disabled={creating} className="text-xs sm:text-sm px-5 py-2.5 rounded-xl font-semibold" style={{ background: 'linear-gradient(155deg, var(--accent-light), var(--accent))', color: '#07101F' }}>
            {creating ? 'Publishing…' : '💾 Publish Handwritten Chapter'}
          </button>
        </form>
      )}

      {previewMode ? (
        <HandwrittenReader notes={previewFiltered} pyqPapers={serverPyqPapers} studentName="Admin Preview" />
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {['All', ...NOTE_CLASSES].map((c) => (
              <button key={c} type="button" onClick={() => setFilterClass(c)} className={`text-xs px-3 py-1.5 rounded-full font-medium ${filterClass === c ? 'bg-[rgba(var(--accent-rgb),0.22)] text-[var(--accent-light)] border border-[var(--accent)]' : 'bg-white/5 text-gray-400'}`}>
                {c}
              </button>
            ))}
            <span className="w-px bg-white/15 mx-1" />
            {['All', ...NOTE_SUBJECTS].map((s) => (
              <button key={s} type="button" onClick={() => setFilterSubject(s)} className={`text-xs px-3 py-1.5 rounded-full font-medium ${filterSubject === s ? 'bg-[rgba(var(--accent-rgb),0.22)] text-[var(--accent-light)] border border-[var(--accent)]' : 'bg-white/5 text-gray-400'}`}>
                {s}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((n) => {
              const rule = config.rules?.[n.id] || { mode: 'auto', studentIds: [] }
              const mode = rule.mode || 'auto'
              return (
                <div key={n.id} className="glass-card rounded-2xl p-4 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[rgba(var(--accent-rgb),0.16)] text-[var(--accent-light)]">{n.klass} · {n.subject}</span>
                        {n.isCustom && <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300">Custom</span>}
                      </div>
                      <h3 className="text-base font-semibold text-white mt-1">{n.chapter}</h3>
                      <p className="text-xs text-gray-400">{n.subtitle}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 items-center">
                      {[
                        ['auto', 'Auto Batch'],
                        ['all', 'All Students'],
                        ['selected', 'Only Selected'],
                        ['hidden', 'Hidden'],
                      ].map(([mKey, mLbl]) => (
                        <button
                          key={mKey}
                          type="button"
                          disabled={savingId === n.id}
                          onClick={() => saveRule(n.id, { mode: mKey, studentIds: rule.studentIds || [] })}
                          className="text-[11px] px-2.5 py-1.5 rounded-lg font-semibold"
                          style={{
                            background: mode === mKey ? 'rgba(var(--accent-rgb),0.22)' : 'rgba(255,255,255,0.05)',
                            border: `1px solid ${mode === mKey ? 'var(--accent)' : 'rgba(255,255,255,0.12)'}`,
                            color: mode === mKey ? 'var(--accent-light)' : 'rgba(226,236,248,0.68)',
                          }}
                        >
                          {mLbl}
                        </button>
                      ))}
                      {n.isCustom && (
                        <button type="button" onClick={() => removeCustomNote(n.id)} className="text-[11px] px-2.5 py-1.5 rounded-lg text-red-300 border border-red-900/50 bg-red-950/30">
                          Delete
                        </button>
                      )}
                    </div>
                  </div>

                  {mode === 'selected' && (
                    <div className="pt-2 border-t border-white/10">
                      <div className="text-[11px] text-gray-400 mb-1.5">Pick exact students who can see &ldquo;{n.chapter}&rdquo;:</div>
                      <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                        {students.map((st) => {
                          const on = (rule.studentIds || []).includes(st.id)
                          return (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => toggleStudentInRule(n.id, st.id)}
                              className="text-[11px] px-2.5 py-1 rounded-full"
                              style={{
                                background: on ? 'rgba(61,220,132,0.18)' : 'rgba(255,255,255,0.05)',
                                border: `1px solid ${on ? 'rgba(61,220,132,0.5)' : 'rgba(255,255,255,0.1)'}`,
                                color: on ? '#7CF0AE' : 'rgba(226,236,248,0.65)',
                              }}
                            >
                              {on ? '✓ ' : ''}{st.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
