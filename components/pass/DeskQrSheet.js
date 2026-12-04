'use client'

import { Qr } from '@/components/pass/VisionPass'
import { PASS_PATH, clock, fmtCode, passUrl, tierOf } from '@/lib/pass'
import { SITE } from '@/lib/site'

/* Interactive on-screen Desk QR Wall: admin can keep this open on a desk
   tablet/laptop so anyone walking in/out can be scanned or tapped in 1 tap. */
export function DeskQrWall({ students, cardOf, parentCardOf, todayMap, selectedIds, onToggleSelect, onQuickDoor, onOpenMock }) {
  if (!students.length) {
    return <div className="glass-card rounded-2xl p-6 text-center text-sm text-gray-400">No students match this filter.</div>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {students.map((s) => {
        const p = cardOf[s.id]
        const pp = parentCardOf[s.id]
        const door = todayMap[s.id]
        const selected = !!selectedIds?.has(s.id)
        const status = !door?.inTime ? 'out' : door.outTime ? 'done' : 'in'
        const statusText = status === 'in'
          ? `IN · ${door.inAt ? clock(door.inAt) : door.inTime}`
          : status === 'done'
            ? `OUT · ${door.outAt ? clock(door.outAt) : door.outTime}`
            : 'Not in yet'

        return (
          <div
            key={s.id}
            className="glass-card rounded-2xl p-3.5 flex flex-col justify-between gap-3 min-w-0"
            style={{
              borderColor: selected ? 'var(--accent)' : status === 'in' ? 'rgba(61,220,132,0.42)' : status === 'done' ? 'rgba(var(--accent-rgb),0.4)' : undefined,
            }}
          >
            <div className="flex items-start justify-between gap-2 min-w-0">
              <label className="flex items-start gap-2 min-w-0 flex-1 cursor-pointer">
                {onToggleSelect && (
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => onToggleSelect(s.id)}
                    aria-label={`Select ${s.name}`}
                    className="mt-0.5 accent-[var(--accent)] w-4 h-4 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <div className="font-semibold text-white text-sm truncate">{s.name}</div>
                  <div className="text-[11px] text-gray-400 truncate">
                    {[s.batch || s.classGroup, s.rollNo && `Roll ${s.rollNo}`].filter(Boolean).join(' · ') || 'Enrolled'}
                  </div>
                </div>
              </label>
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                style={{
                  background: status === 'in' ? 'rgba(61,220,132,0.16)' : status === 'done' ? 'rgba(var(--accent-rgb),0.16)' : 'rgba(255,255,255,0.06)',
                  color: status === 'in' ? '#7CF0AE' : status === 'done' ? 'var(--accent-light)' : 'rgba(226,236,248,0.6)',
                }}
              >
                {statusText}
              </span>
            </div>

            {p ? (
              <div className="flex items-center gap-3 bg-white/[0.03] rounded-xl p-2 border border-white/10">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-white p-1 shrink-0">
                  <Qr value={passUrl(p.code)} label={`QR for ${s.name}`} />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="font-mono text-xs font-bold tracking-widest text-[var(--accent-light)] truncate">
                    {fmtCode(p.code)}
                  </div>
                  <div className="text-[11px] text-gray-300">
                    {tierOf(p.points).tier.name} · {p.points || 0} pts
                  </div>
                  {p.est ? <div className="text-[11px] text-emerald-300">Est: {p.est}%</div> : null}
                  {pp && <div className="text-[10px] text-gray-400 truncate">Guardian: {fmtCode(pp.code)}</div>}
                </div>
              </div>
            ) : (
              <div className="rounded-xl p-4 text-center text-xs text-gray-400 border border-dashed border-white/15">
                No pass issued yet
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {p && (
                <button
                  type="button"
                  onClick={() => onQuickDoor(p.code, status === 'in')}
                  className="flex-1 min-w-[5rem] text-xs py-2 px-2.5 rounded-lg font-semibold transition-all"
                  style={{
                    background: status === 'in' ? 'rgba(var(--accent-rgb),0.2)' : 'rgba(61,220,132,0.16)',
                    border: `1px solid ${status === 'in' ? 'rgba(var(--accent-rgb),0.48)' : 'rgba(61,220,132,0.42)'}`,
                    color: status === 'in' ? 'var(--accent-light)' : '#7CF0AE',
                  }}
                >
                  {status === 'in' ? 'Check OUT + Note' : status === 'done' ? 'Edit Note' : 'Check IN'}
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenMock(s)}
                className="text-xs py-2 px-2.5 rounded-lg font-semibold bg-white/[0.06] text-gray-200 border border-white/10"
              >
                + Mock
              </button>
              {p && (
                <a
                  href={`${PASS_PATH}/${p.code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs py-2 px-2.5 rounded-lg font-semibold bg-white/[0.06] text-gray-200 border border-white/10"
                >
                  Open
                </a>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* Printable A4 Desk Master QR Directory (hidden on screen; visible during window.print()
   when body[data-desk-print="1"] is active). Cleanly prints 8 student QR badges per A4 sheet. */
export function DeskQrPrintBinder({ students, cardOf, batchLabel = 'All Batches' }) {
  const ready = students.filter((s) => !!cardOf[s.id])
  return (
    <section className="desk-qr-sheet hidden" aria-hidden>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '2px solid #0f172a', paddingBottom: '6px', marginBottom: '12px' }}>
        <div>
          <h1 style={{ fontSize: '18pt', fontWeight: 700, margin: 0, color: '#0f172a', fontFamily: 'var(--font-display)' }}>
            {SITE.shortName} · Front Desk Master QR Sheet
          </h1>
          <p style={{ fontSize: '9pt', margin: '2px 0 0', color: '#475569' }}>
            Batch: {batchLabel} · {ready.length} student passes · Scan IN on arrival &amp; OUT on departure
          </p>
        </div>
        <div style={{ fontSize: '8.5pt', fontWeight: 600, color: '#334155' }}>visionsuccessuna.com/admin</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
        {ready.map((s) => {
          const p = cardOf[s.id]
          return (
            <div
              key={s.id}
              style={{
                border: '1.5px solid #1e293b',
                borderRadius: '10px',
                padding: '9px 11px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                breakInside: 'avoid',
                pageBreakInside: 'avoid',
                background: '#ffffff',
              }}
            >
              <div style={{ width: '78px', height: '78px', flexShrink: 0, border: '1px solid #cbd5e1', borderRadius: '6px', padding: '3px', background: '#fff' }}>
                <Qr value={passUrl(p.code)} label="" />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '7pt', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#854d0e' }}>
                  VISION PASS · DESK QR
                </div>
                <div style={{ fontSize: '12pt', fontWeight: 700, color: '#0f172a', lineHeight: 1.15, marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {s.name}
                </div>
                <div style={{ fontSize: '8pt', color: '#334155', marginTop: '2px' }}>
                  {[s.batch || s.classGroup, s.rollNo && `Roll ${s.rollNo}`].filter(Boolean).join(' · ') || 'Enrolled'}
                </div>
                {s.fatherName && (
                  <div style={{ fontSize: '7.5pt', color: '#475569', marginTop: '1px' }}>
                    Parent: {s.fatherName}{s.phone ? ` · ${s.phone}` : ''}
                  </div>
                )}
                <div style={{ fontSize: '9.5pt', fontWeight: 700, fontFamily: 'ui-monospace, Consolas, monospace', letterSpacing: '0.12em', color: '#0f172a', marginTop: '4px' }}>
                  {fmtCode(p.code)}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
