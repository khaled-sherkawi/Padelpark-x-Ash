// Courts, prices and opening hours (Court Booking page and the homepage booking bar)
import { timeLabel } from '../utils/dates.js'

export const COURTS = {
  outdoor: { id: 'outdoor', name: 'Outdoors Standard Court', pricePerHour: 10, pricePerDay: 35, photo: 'booking/court-outdoor.png' },
  indoor: { id: 'indoor', name: 'Indoors Standard Court', pricePerHour: 8, pricePerDay: 30, photo: 'booking/court-indoor.png' },
}

// Open 8:00 AM to midnight, bookable every half hour
export const OPENING_HOURS = { open: 8 * 60, close: 24 * 60 }
export const START_TIMES = Array.from({ length: 32 }, (_, i) => timeLabel(OPENING_HOURS.open + i * 30))

export const DURATIONS = [
  { value: '1', label: '1 hour' },
  { value: '1.5', label: '1.5 hours' },
  { value: '2', label: '2 hours' },
  { value: 'day', label: 'Full day' },
]

export const PLAYER_COUNTS = [1, 2, 3, 4]
export const playersLabel = (count) => `${count} Player${count > 1 ? 's' : ''}`
