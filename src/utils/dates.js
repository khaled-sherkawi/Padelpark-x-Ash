// Small date helpers used by bookings and memberships
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const pad = (n) => String(n).padStart(2, '0')

export const toIsoDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
export const isToday = (iso) => iso === toIsoDate(new Date())

export function addMonths(date, count) {
  const next = new Date(date)
  next.setMonth(next.getMonth() + count)
  return next
}

export function addYears(date, count) {
  const next = new Date(date)
  next.setFullYear(next.getFullYear() + count)
  return next
}

// "2026-12-06" -> "December 6 2026"
export function formatLongDate(iso) {
  const d = new Date(`${iso}T12:00:00`)
  return `${MONTHS[d.getMonth()]} ${d.getDate()} ${d.getFullYear()}`
}

// "9:30 PM" -> minutes after midnight
export function minutesOf(time) {
  const [, hours, minutes, half] = /(\d+):(\d+) (AM|PM)/.exec(time)
  return ((Number(hours) % 12) + (half === 'PM' ? 12 : 0)) * 60 + Number(minutes)
}

// minutes after midnight -> "9:30 PM"
export function timeLabel(minutes) {
  const hours = Math.floor(minutes / 60) % 24
  return `${((hours + 11) % 12) + 1}:${pad(minutes % 60)} ${hours < 12 ? 'AM' : 'PM'}`
}

// The next `count` days as { iso: '2026-12-06', short: '6 DEC', long: 'Sunday, December 6' }
export function upcomingDays(count = 60) {
  const days = []
  const day = new Date()
  day.setHours(12, 0, 0, 0)
  for (let i = 0; i < count; i++) {
    days.push({
      iso: toIsoDate(day),
      short: `${day.getDate()} ${MONTHS[day.getMonth()].slice(0, 3).toUpperCase()}`,
      long: `${day.toLocaleString('en-US', { weekday: 'long' })}, ${MONTHS[day.getMonth()]} ${day.getDate()}`,
    })
    day.setDate(day.getDate() + 1)
  }
  return days
}
