'use client'

import qrcode from 'qrcode-generator'
import { fmtCode, passUrl } from '@/lib/pass'
import { SITE } from '@/lib/site'

function drawVectorQr(doc, text, x, y, sizeMm) {
  const qr = qrcode(0, 'M')
  qr.addData(text)
  qr.make()
  const count = qr.getModuleCount()
  const pad = 1.6
  const inner = sizeMm - pad * 2
  const cell = inner / count

  // White quiet zone
  doc.setFillColor(255, 255, 255)
  doc.setDrawColor(203, 213, 225)
  doc.setLineWidth(0.25)
  doc.roundedRect(x, y, sizeMm, sizeMm, 1.5, 1.5, 'FD')

  doc.setFillColor(6, 14, 27)
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        doc.rect(x + pad + c * cell, y + pad + r * cell, cell + 0.03, cell + 0.03, 'F')
      }
    }
  }
}

function drawPassCard(doc, item, x, y, w, h) {
  const { student, pass, roleLabel } = item
  // Outer card frame + gold corner ornaments
  doc.setFillColor(255, 255, 255)
  doc.setDrawColor(20, 38, 66)
  doc.setLineWidth(0.35)
  doc.roundedRect(x, y, w, h, 2.5, 2.5, 'FD')

  // Subtle dashed outer cut corner ticks
  doc.setDrawColor(196, 154, 53)
  doc.setLineWidth(0.45)
  doc.line(x + 1.5, y + h - 5.2, x + 1.5, y + h - 1.5)
  doc.line(x + 1.5, y + h - 1.5, x + 5.2, y + h - 1.5)
  doc.line(x + w - 5.2, y + h - 1.5, x + w - 1.5, y + h - 1.5)
  doc.line(x + w - 1.5, y + h - 5.2, x + w - 1.5, y + h - 1.5)

  // Top obsidian sapphire header + gold accent line
  doc.setFillColor(6, 14, 27)
  doc.roundedRect(x, y, w, 8.5, 2.5, 2.5, 'F')
  doc.rect(x, y + 5, w, 3.5, 'F')
  doc.setFillColor(229, 193, 88)
  doc.rect(x, y + 8.5, w, 0.7, 'F')

  doc.setTextColor(250, 230, 162)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7.2)
  doc.text(`${SITE.shortName.toUpperCase()} · DESK QR`, x + 3.2, y + 5.6)

  doc.setTextColor(226, 236, 248)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(6.6)
  doc.text(roleLabel, x + w - 3.2, y + 5.6, { align: 'right' })

  // Crisp Vector QR Code (left)
  const qrSize = 29
  const qrX = x + 3.2
  const qrY = y + 12.2
  drawVectorQr(doc, passUrl(pass.code), qrX, qrY, qrSize)

  // Details (right)
  const tx = qrX + qrSize + 3.2
  const maxTw = w - (tx - x) - 3
  doc.setTextColor(6, 14, 27)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  const nameLines = doc.splitTextToSize(String(student.name || pass.first || 'Student'), maxTw).slice(0, 2)
  doc.text(nameLines, tx, y + 15.5)

  const nameBottom = y + 15.5 + (nameLines.length - 1) * 4.3
  doc.setTextColor(51, 65, 85)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7.6)
  const meta = [student.batch || student.classGroup, student.rollNo && `Roll ${student.rollNo}`].filter(Boolean).join(' · ') || 'Enrolled'
  doc.text(doc.splitTextToSize(meta, maxTw).slice(0, 1), tx, nameBottom + 4.4)

  if (student.fatherName || student.phone) {
    doc.setTextColor(71, 85, 105)
    doc.setFontSize(7)
    const guardian = [student.fatherName && `Parent: ${student.fatherName}`, student.phone].filter(Boolean).join(' · ')
    doc.text(doc.splitTextToSize(guardian, maxTw).slice(0, 2), tx, nameBottom + 8.6)
  }

  // Pass Code Badge
  doc.setFillColor(250, 245, 230)
  doc.setDrawColor(196, 154, 53)
  doc.setLineWidth(0.3)
  doc.roundedRect(tx, y + h - 14.5, maxTw, 7.2, 1.2, 1.2, 'FD')
  doc.setTextColor(122, 90, 20)
  doc.setFont('courier', 'bold')
  doc.setFontSize(9.5)
  doc.text(fmtCode(pass.code), tx + maxTw / 2, y + h - 9.7, { align: 'center' })

  // Footer micro URL
  doc.setTextColor(100, 116, 139)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(6.0)
  doc.text(`Scan IN/OUT · Portal & 10-Yr Board PYQs: /pass/${pass.code}`, x + 3.2, y + h - 3)
}

/* Generate & trigger immediate browser download of an A4 PDF holding 8 crisp
   QR pass cards per sheet for the admin's desk binder. */
export async function downloadDeskPassesPdf({ students, cardOf, parentCardOf, includeParents = false, batchLabel = 'Selected' }) {
  const items = []
  for (const s of students) {
    const sp = cardOf[s.id]
    if (sp) items.push({ student: s, pass: sp, roleLabel: 'STUDENT PASS' })
    if (includeParents && parentCardOf?.[s.id]) {
      items.push({ student: s, pass: parentCardOf[s.id], roleLabel: 'PARENT PASS' })
    }
  }
  if (!items.length) return 0

  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

  const perPage = 8
  const totalPages = Math.ceil(items.length / perPage)
  const dateStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  const drawHeaderFooter = (pageIdx) => {
    doc.setTextColor(6, 14, 27)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(13)
    doc.text(`${SITE.shortName} · Front Desk QR Passes`, 10, 12.5)

    doc.setTextColor(71, 85, 105)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.2)
    doc.text(
      `Selection: ${batchLabel} · ${items.length} pass${items.length > 1 ? 'es' : ''} · Generated ${dateStr}`,
      10,
      17.2,
    )
    doc.text(`Page ${pageIdx + 1} / ${totalPages}`, 200, 12.5, { align: 'right' })

    doc.setDrawColor(203, 213, 225)
    doc.setLineWidth(0.3)
    doc.line(10, 19.5, 200, 19.5)

    doc.setFontSize(7.2)
    doc.setTextColor(100, 116, 139)
    doc.text(`${SITE.url}/admin · Point camera scanner here when student checks in or out`, 105, 290, { align: 'center' })
  }

  const cardW = 91
  const cardH = 62.5
  const gapX = 8
  const gapY = 4.2
  const startY = 22.5

  items.forEach((item, i) => {
    const slot = i % perPage
    const pageIdx = Math.floor(i / perPage)
    if (i > 0 && slot === 0) doc.addPage()
    if (slot === 0) drawHeaderFooter(pageIdx)

    const col = slot % 2
    const row = Math.floor(slot / 2)
    const x = 10 + col * (cardW + gapX)
    const y = startY + row * (cardH + gapY)
    drawPassCard(doc, item, x, y, cardW, cardH)
  })

  const slug = String(batchLabel || 'selected').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'desk'
  const ymd = new Date().toISOString().slice(0, 10)
  doc.save(`VisionSuccess-Passes-${slug}-${ymd}.pdf`)
  return items.length
}
