// Receipt numbers and the downloadable receipt image (court bookings and drinks orders)
import { readJSON, writeJSON } from './storage.js'

// Never repeats: date + a running number, e.g. PP-261207-0003. Every number handed out is remembered,
// so even if the running number is lost a number already used is skipped.
const ISSUED = 'pp-receipts-issued'

export function nextReceiptNumber(prefix) {
  const issued = new Set(readJSON(ISSUED, []))
  const d = new Date()
  const date = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  let count = readJSON('pp-receipt-seq', 0)
  let number
  do {
    count += 1
    number = `${prefix}-${date}-${String(count).padStart(4, '0')}`
  } while (issued.has(number))
  writeJSON('pp-receipt-seq', count)
  writeJSON(ISSUED, [...issued, number])
  return number
}

const COLORS = { green: '#014d3c', lime: '#aed138', cream: '#f3efe6', line: 'rgba(1,77,60,0.15)' }

// Draws a summary ({ heading, number, rows, total, note, createdAt }) as a branded PNG and downloads it
export async function downloadReceipt(summary) {
  await document.fonts.ready
  const rows = [['Receipt no.', summary.number], ...summary.rows, ['Date', new Date(summary.createdAt).toLocaleString('en-GB')]]
  const width = 900
  const height = 560 + rows.length * 64
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  const box = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill() }
  const rightText = (text, x, y) => { ctx.textAlign = 'right'; ctx.fillText(text, x, y); ctx.textAlign = 'left' }

  ctx.fillStyle = COLORS.cream
  ctx.fillRect(0, 0, width, height)
  box(0, 0, width, 230, [0, 0, 60, 60], COLORS.green)
  ctx.fillStyle = COLORS.lime
  ctx.font = "110px 'Bebas Neue'"
  ctx.fillText(summary.receiptHeading, 60, 140)
  ctx.fillStyle = '#ffffff'
  ctx.font = '600 26px Poppins'
  ctx.fillText('Padel Park × Ash Lounge', 60, 190)

  const cardHeight = rows.length * 64 + 150
  box(60, 280, width - 120, cardHeight, 40, '#ffffff')
  rows.forEach(([label, value], i) => {
    const y = 350 + i * 64
    ctx.fillStyle = COLORS.green
    ctx.font = '500 26px Poppins'
    ctx.fillText(label, 110, y)
    ctx.font = '700 26px Poppins'
    rightText(String(value), width - 110, y)
    if (i < rows.length - 1) { ctx.fillStyle = COLORS.line; ctx.fillRect(110, y + 26, width - 220, 2) }
  })
  const totalY = 280 + cardHeight - 104
  box(110, totalY, width - 220, 74, 18, COLORS.green)
  ctx.fillStyle = '#ffffff'
  ctx.font = '700 30px Poppins'
  ctx.fillText('Total', 140, totalY + 48)
  ctx.fillStyle = COLORS.lime
  ctx.font = '700 34px Poppins'
  rightText(summary.total, width - 140, totalY + 50)

  ctx.fillStyle = COLORS.green
  ctx.font = '500 22px Poppins'
  ctx.fillText(summary.note, 60, height - 90)
  ctx.fillText('+961 81 717 474 · Padelpark.lb@outlook.com · @padelpark_lb', 60, height - 50)

  const link = document.createElement('a')
  link.download = `PadelPark-receipt-${summary.number}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
