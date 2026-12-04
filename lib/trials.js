/* Normalize mock test documents across both the admin desk and the
   Android/Batcomputer app so Portal and VisionPass display every mock consistently. */

export function tsMs(v) {
  if (!v) return 0
  if (typeof v?.toDate === 'function') return v.toDate().getTime()
  const t = new Date(v).getTime()
  return Number.isFinite(t) ? t : 0
}

export function normalizeTrial(raw = {}, id = '') {
  const score = raw.score ?? raw.obtained ?? raw.marks
  const maxScore = raw.maxScore ?? raw.totalMarks ?? raw.total ?? raw.outOf ?? 100
  const hasNumScore = score !== undefined && score !== null && score !== '' && !Number.isNaN(Number(score))
  const computedPct = hasNumScore && Number(maxScore) > 0
    ? Math.round((Number(score) / Number(maxScore)) * 100)
    : null
  const percent = raw.percent ?? raw.percentage ?? computedPct
  const ms = tsMs(raw.date || raw.takenAt || raw.createdAt || raw.recordedAt)

  return {
    id,
    title: String(raw.title || raw.testName || raw.name || raw.topic || 'Mock Test'),
    subject: String(raw.subject || raw.course || '').trim(),
    score: hasNumScore ? Number(score) : null,
    maxScore: Number(maxScore) || 100,
    percent: percent != null && Number.isFinite(Number(percent)) ? Math.max(0, Math.min(100, Math.round(Number(percent)))) : null,
    rank: raw.rank ? String(raw.rank) : '',
    remarks: String(raw.remarks || raw.note || raw.feedback || '').trim(),
    ms,
    dateLabel: ms ? new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }) : '',
  }
}

export function sortTrialsDesc(docs = []) {
  return docs
    .map((d) => normalizeTrial(d.data ? d.data() : d, d.id || ''))
    .filter((t) => t.percent !== null || t.score !== null || t.title)
    .sort((a, b) => b.ms - a.ms)
}

export function calcTrialStats(trials = []) {
  const pcts = trials.map((t) => t.percent).filter((p) => p !== null)
  if (!pcts.length) return { avg: null, best: null, latest: null }
  const sum = pcts.reduce((a, b) => a + b, 0)
  return {
    avg: Math.round(sum / pcts.length),
    best: Math.max(...pcts),
    latest: pcts[0],
  }
}
