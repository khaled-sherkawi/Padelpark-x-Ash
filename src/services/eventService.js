// Event registrations, kept in this browser. Spots left = the event's spots minus everyone already booked,
// including the registrations made here, so the cards, calendar and summary all count down together.
import { EVENTS, eventById } from '../data/events.js'
import { readJSON, writeJSON } from './storage.js'

const KEY = 'pp-event-registrations'

const allRegistrations = () => readJSON(KEY, [])

export const registrationsFor = (eventId) => allRegistrations().filter((item) => item.eventId === eventId)

export function spotsLeft(event) {
  return Math.max(0, event.capacity - event.taken - registrationsFor(event.id).length)
}

// share of the bar that is filled (spots already taken)
export const takenShare = (event) => 1 - spotsLeft(event) / event.capacity

export function isRegistered(eventId, email) {
  if (!email) return false
  const key = email.toLowerCase()
  return registrationsFor(eventId).some((item) => item.email === key)
}

export function saveRegistration(registration) {
  const item = { ...registration, email: registration.email.toLowerCase(), createdAt: new Date().toISOString() }
  writeJSON(KEY, [item, ...allRegistrations()])
  return item
}

export const myRegistrations = (email) => (email ? allRegistrations().filter((item) => item.email === email.toLowerCase()) : [])

// "6 spots left", "4 teams left", "Almost full", "Sold out"
export function spotsText(event, long = false) {
  const left = spotsLeft(event)
  if (left === 0) return 'Sold out'
  if (event.spotsLabel && !long) return event.spotsLabel
  const word = event.unit === 'team' ? (left === 1 ? 'team' : 'teams') : (left === 1 ? 'spot' : 'spots')
  return long ? `${left} of ${event.capacity} ${event.unit === 'team' ? 'teams' : 'spots'} left` : `${left} ${word} left`
}

// the next event from today on (for the "Next up" card)
export function nextEvent(today = new Date()) {
  const iso = isoDate(today)
  return [...EVENTS].sort((a, b) => a.date.localeCompare(b.date)).find((event) => event.date >= iso) || EVENTS[0]
}

export const eventsInMonth = (monthKey) => EVENTS.filter((event) => event.date.startsWith(monthKey)).sort((a, b) => a.date.localeCompare(b.date))

export function isoDate(date) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// "Thu", "THU", "Thursday", "DEC", "December" for an event date (read as a local date, never shifted by time zones)
export function dateParts(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
  const month = date.toLocaleDateString('en-US', { month: 'long' })
  return { day: String(d).padStart(2, '0'), dayNumber: d, weekday, weekdayShort: weekday.slice(0, 3), month, monthShort: month.slice(0, 3).toUpperCase(), year: y }
}

export const longDate = (iso) => { const p = dateParts(iso); return `${p.weekday}, ${p.dayNumber} ${p.month} ${p.year}` }

export { eventById }
