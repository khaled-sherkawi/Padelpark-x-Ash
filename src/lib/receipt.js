// Draws any summary (court booking or drinks order) as a branded PNG receipt and downloads it. No libraries needed.
import { GREEN, LIME, CREAM } from './theme.js'

export async function downloadReceipt(s) {
  await document.fonts.ready
  const rows = [['Receipt no.', s.no], ...s.rows, ['Date', new Date(s.at).toLocaleString('en-GB')]]
  const W = 900; const H = 560 + rows.length * 64
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const g = c.getContext('2d')
  const round = (x, y, w, h, r, fill) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill() }
  const right = (t, x, y) => { g.textAlign = 'right'; g.fillText(t, x, y); g.textAlign = 'left' }
  g.fillStyle = CREAM; g.fillRect(0, 0, W, H)
  round(0, 0, W, 230, [0, 0, 60, 60], GREEN)
  g.fillStyle = LIME; g.font = "110px 'Bebas Neue'"; g.fillText(s.receiptTitle, 60, 140)
  g.fillStyle = '#ffffff'; g.font = '600 26px Poppins'; g.fillText('Padel Park × Ash Lounge', 60, 190)
  const cardH = rows.length * 64 + 150
  round(60, 280, W - 120, cardH, 40, '#ffffff')
  rows.forEach(([k, v], i) => {
    const y = 350 + i * 64
    g.fillStyle = GREEN; g.font = '500 26px Poppins'; g.fillText(k, 110, y)
    g.font = '700 26px Poppins'; right(String(v), W - 110, y)
    if (i < rows.length - 1) { g.fillStyle = 'rgba(1,77,60,0.15)'; g.fillRect(110, y + 26, W - 220, 2) }
  })
  const ty = 280 + cardH - 104
  round(110, ty, W - 220, 74, 18, GREEN)
  g.fillStyle = '#ffffff'; g.font = '700 30px Poppins'; g.fillText('Total', 140, ty + 48)
  g.fillStyle = LIME; g.font = '700 34px Poppins'; right(s.total, W - 140, ty + 50)
  g.fillStyle = GREEN; g.font = '500 22px Poppins'
  g.fillText(s.note, 60, H - 90)
  g.fillText('+961 81 717 474 · Padelpark.lb@outlook.com · @padelpark_lb', 60, H - 50)
  const a = document.createElement('a')
  a.download = `PadelPark-receipt-${s.no}.png`
  a.href = c.toDataURL('image/png'); a.click()
}
