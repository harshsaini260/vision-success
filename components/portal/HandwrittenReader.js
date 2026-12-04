'use client'

import { useMemo, useState } from 'react'
import { NOTE_CLASSES, NOTE_SUBJECTS } from '@/lib/handwrittenNotes'
import NoteDiagram from '@/components/portal/NoteDiagrams'
import { SITE, wa } from '@/lib/site'
import './portal.css'

/* ─── HARSH SAINI HANDWRITTEN STUDY VAULT ───
   Physical ruled notebook feel in Harsh Sir's Kalam handwriting ink with
   fountain-pen vector diagrams, crimson Board/JEE/NEET trap boxes, highlighter
   formulas, and Polar bear ink watermark. */

export default function HandwrittenReader({ notes = [], studentName = 'Student' }) {
  const [klass, setKlass] = useState('All')
  const [subject, setSubject] = useState('All')
  const [openId, setOpenId] = useState(null)

  const filtered = useMemo(() => {
    return notes.filter((n) => {
      if (klass !== 'All' && n.klass !== klass) return false
      if (subject !== 'All' && n.subject !== subject) return false
      return true
    })
  }, [notes, klass, subject])

  const activeNote = useMemo(() => filtered.find((n) => n.id === openId) || notes.find((n) => n.id === openId) || null, [filtered, notes, openId])

  const availableClasses = useMemo(() => ['All', ...NOTE_CLASSES.filter((c) => notes.some((n) => n.klass === c))], [notes])
  const availableSubjects = useMemo(() => ['All', ...NOTE_SUBJECTS.filter((s) => notes.some((n) => n.subject === s))], [notes])

  return (
    <section className="pt-card" aria-labelledby="pt-vault">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
        <div>
          <p className="vp-kicker" style={{ marginBottom: '0.25rem' }}>Authored by {activeNote?.author || 'Harsh Saini'} · Fountain Pen Notes</p>
          <h2 id="pt-vault" className="vp-h2" style={{ marginBottom: 0 }}>
            Handwritten Study <em>Vault</em> ({notes.length})
          </h2>
        </div>
        {activeNote && (
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button type="button" className="pt-chip pt-chip--topic cursor-pointer" onClick={() => window.print()}>
              🖨 Print Notebook
            </button>
            <button type="button" className="pt-chip cursor-pointer" onClick={() => setOpenId(null)}>
              ← All Notebooks
            </button>
          </div>
        )}
      </div>

      {!activeNote ? (
        <>
          {notes.length > 0 && (
            <div style={{ display: 'grid', gap: '0.45rem', marginBottom: '0.9rem' }}>
              {availableClasses.length > 2 && (
                <div className="pt-filter-row no-scrollbar">
                  {availableClasses.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setKlass(c)}
                      className={`pt-pill ${klass === c ? 'is-on' : ''}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
              {availableSubjects.length > 2 && (
                <div className="pt-filter-row no-scrollbar">
                  {availableSubjects.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSubject(s)}
                      className={`pt-pill ${subject === s ? 'is-on' : ''}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {filtered.length === 0 ? (
            <p className="vp-body">
              {notes.length === 0
                ? 'No handwritten notebooks unlocked for your account yet. Ask Harsh Sir to unlock your batch chapters.'
                : 'No notebooks match that class or subject filter.'}
            </p>
          ) : (
            <div className="pt-vault-grid">
              {filtered.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setOpenId(n.id)}
                  className="pt-notebook-card"
                >
                  <div className="pt-nb-spine" aria-hidden />
                  <div className="pt-nb-top">
                    <span className="pt-chip">{n.klass} · {n.subject}</span>
                    {n.diagramKey && <span className="pt-chip pt-chip--topic">✏ Diagram</span>}
                  </div>
                  <b>{n.chapter}</b>
                  <small>{n.subtitle}</small>
                  <div className="pt-nb-foot">
                    <span>✍ {n.author || 'Harsh Saini'}</span>
                    <em>Open notebook →</em>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <article className="pt-paper-sheet">
          {/* Header stamped in ink inside the top margin */}
          <header className="pt-paper-head">
            <div>
              <span className="pt-paper-meta">{activeNote.klass} · {activeNote.subject} · {activeNote.tag}</span>
              <h3>{activeNote.chapter}</h3>
              <p className="pt-paper-sub">{activeNote.subtitle}</p>
            </div>
            <div className="pt-paper-seal">
              <img src="/images/pola/pola-ink.webp" alt="" width="54" height="62" />
              <span>Copy of {studentName}</span>
            </div>
          </header>

          {/* Ink-drawn Diagram */}
          {activeNote.diagramKey && (
            <NoteDiagram diagramKey={activeNote.diagramKey} caption={activeNote.diagramCaption} />
          )}

          {/* Handwritten Notebook Pages */}
          {(activeNote.pages || []).map((pg, idx) => (
            <section key={idx} className="pt-paper-sec">
              {pg.heading && <h4>{pg.heading}</h4>}
              <ul>
                {(pg.body || []).map((line, li) => (
                  <li key={li}>{line}</li>
                ))}
              </ul>
              {pg.boxText && (
                <div className="pt-paper-trap">
                  <b>{pg.boxTitle || 'Exam Highlight ★'}</b>
                  <p>{pg.boxText}</p>
                </div>
              )}
              {pg.formula && (
                <div className="pt-paper-formula">
                  <span>FORMULA SHEET:</span> <b>{pg.formula}</b>
                </div>
              )}
            </section>
          ))}

          <footer className="pt-paper-sign">
            <div>
              <b>— {activeNote.author || 'Harsh Saini'}</b>
              <span>Vision Success · Handwritten Desk Archive, Una</span>
            </div>
            <a
              href={wa(`Namaste ${SITE.contactName}! Doubt in handwritten note "${activeNote.chapter}" (${activeNote.klass}): `)}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-paper-wa"
            >
              Ask a doubt on this chapter →
            </a>
          </footer>
        </article>
      )}
    </section>
  )
}
