// A court booking as it is saved, and as the summary shown in the checkout, the receipt and Booking History.
// Booking: { receiptNumber, court, courtId, date, dateLabel, time, duration, durationLabel, players, total, payment, cardLast4, createdAt }
import { playersLabel } from '../data/courts.js'

// bookings saved by the first version of the site used shorter names (no, at, dur, pay, last4)
export function normalizeBooking(booking) {
  if (booking.createdAt) return booking
  return {
    receiptNumber: booking.no || `PP-${String(booking.at).slice(-6)}`,
    court: booking.court,
    courtId: booking.courtKey,
    date: booking.date,
    dateLabel: booking.dateLabel,
    time: booking.time,
    duration: booking.dur,
    durationLabel: booking.duration,
    players: booking.players,
    total: booking.total,
    payment: booking.pay,
    cardLast4: booking.last4 || '',
    createdAt: booking.at,
  }
}

export const bookingSummary = (booking) => ({
  title: 'Booking summary',
  receiptHeading: 'BOOKING RECEIPT',
  number: booking.receiptNumber,
  createdAt: booking.createdAt,
  rows: [
    ['Court', booking.court],
    ['Date', booking.dateLabel],
    ['Time', booking.time],
    ['Duration', booking.durationLabel],
    ['Players', playersLabel(booking.players)],
    ['Payment', booking.payment === 'visa' ? `Visa •••• ${booking.cardLast4}` : 'At the door'],
  ],
  total: `$${booking.total}`,
  note: booking.payment === 'door' ? 'Please pay at the front desk when you arrive.' : 'Demo payment: no money was charged.',
})
