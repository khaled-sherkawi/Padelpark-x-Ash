// Draws a booking receipt as a PNG (brand colours and fonts) and downloads it. No libraries needed.
const GREEN = '#014d3c'
const LIME = '#aed138'

export async function downloadReceipt(b) {
  await document.fonts.ready
  const W = 900, H = 1100, c = document.createElement('canvas')
  c.width = W; c.height = H
  const g = c.getContext('2d')
  const round = (x, y, w, h, r, fill) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill() }
  g.fillStyle = '#f3efe6'; g.fillRect(0, 0, W, H)
  round(0, 0, W, 230, [0, 0, 60, 60], GREEN)
  g.fillStyle = LIME; g.font = "110px 'Bebas Neue'"; g.fillText('BOOKING RECEIPT', 60, 140)
  g.fillStyle = '#ffffff'; g.font = "600 26px Poppins"; g.fillText('Padel Park × Ash Lounge', 60, 190)
  round(60, 280, W - 120, 620, 40, '#ffffff')
  const rows = [['Booking no.', `PP-${String(b.at).slice(-6)}`], ['Court', b.court], ['Date', b.dateLabel], ['Time', b.time], ['Duration', b.duration],
    ['Players', `${b.players} player${b.players > 1 ? 's' : ''}`], ['Payment', b.pay === 'visa' ? `Visa •••• ${b.last4}` : 'At the door'], ['Booked on', new Date(b.at).toLocaleString('en-GB')]]
  rows.forEach(([k, v], i) => {
    const y = 350 + i * 64
    g.fillStyle = GREEN; g.font = '500 26px Poppins'; g.fillText(k, 110, y)
    g.font = '700 26px Poppins'; g.textAlign = 'right'; g.fillText(v, W - 110, y); g.textAlign = 'left'
    if (i < rows.length - 1) { g.fillStyle = 'rgba(1,77,60,0.15)'; g.fillRect(110, y + 26, W - 220, 2) }
  })
  round(110, 880 - 70, W - 220, 74, 18, GREEN)
  g.fillStyle = '#ffffff'; g.font = '700 30px Poppins'; g.fillText('Total', 140, 858)
  g.fillStyle = LIME; g.font = '700 38px Poppins'; g.textAlign = 'right'; g.fillText(`$${b.total}`, W - 140, 860); g.textAlign = 'left'
  g.fillStyle = GREEN; g.font = '500 22px Poppins'
  g.fillText(b.pay === 'door' ? 'Please pay at the front desk when you arrive.' : 'Demo payment: no money was charged.', 60, 960)
  g.fillText('+961 81 717 474 · Padelpark.lb@outlook.com · @padelpark_lb', 60, 1000)
  const a = document.createElement('a')
  a.download = `PadelPark-receipt-${String(b.at).slice(-6)}.png`
  a.href = c.toDataURL('image/png'); a.click()
}
