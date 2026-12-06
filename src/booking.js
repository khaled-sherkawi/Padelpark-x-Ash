// Shared booking options (homepage hero widget and Court Booking page)
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// Courts are open 08:00 – 00:00 (Homepage, Opening hours): half-hour slots
export const HOURS = Array.from({ length: 32 }, (_, i) => {
  const m = 8 * 60 + i * 30
  const h = Math.floor(m / 60), mm = m % 60
  return `${((h + 11) % 12) + 1}:${mm ? '30' : '00'} ${h < 12 ? 'AM' : 'PM'}`
})

export const PLAYERS = [1, 2, 3, 4]
export const playersLabel = (n) => `${n} Player${n > 1 ? 's' : ''}`

// next 60 days, as { iso: '2026-12-06', short: '6 DEC', long: 'Sunday, December 6' }
export function upcomingDays(count = 60) {
  const out = []
  const d = new Date(); d.setHours(12, 0, 0, 0)
  for (let i = 0; i < count; i++) {
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    out.push({ iso, short: `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3).toUpperCase()}`, long: `${d.toLocaleString('en-US', { weekday: 'long' })}, ${MONTHS[d.getMonth()]} ${d.getDate()}` })
    d.setDate(d.getDate() + 1)
  }
  return out
}

export const COURTS = {
  outdoor: { name: 'Outdoors Standard Court', hour: 10, day: 35 },
  indoor: { name: 'Indoors Standard Court', hour: 8, day: 30 },
}

// A court booking as a summary (used by the booking summary, the receipt and Booking History)
export const bookingSummary = (b) => ({
  title: 'Booking summary',
  receiptTitle: 'BOOKING RECEIPT',
  no: `PP-${String(b.at).slice(-6)}`,
  at: b.at,
  rows: [['Court', b.court], ['Date', b.dateLabel], ['Time', b.time], ['Duration', b.duration], ['Players', playersLabel(b.players)],
    ['Payment', b.pay === 'visa' ? `Visa •••• ${b.last4}` : 'At the door']],
  total: `$${b.total}`,
  note: b.pay === 'door' ? 'Please pay at the front desk when you arrive.' : 'Demo payment: no money was charged.',
})
