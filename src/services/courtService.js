// Court availability: every confirmed booking (members and guests) blocks that court's time
import { readJSON, writeJSON } from './storage.js'
import { OPENING_HOURS, START_TIMES } from '../data/courts.js'
import { minutesOf, isToday } from '../utils/dates.js'

const SLOTS = 'pp-slots' // [{ court, date, start, minutes }]

// slots saved by the first version of the site used the names courtKey and mins
const loadSlots = () => readJSON(SLOTS, []).map((slot) => ({
  court: slot.court ?? slot.courtKey,
  date: slot.date,
  start: slot.start,
  minutes: slot.minutes ?? slot.mins,
}))

export const durationMinutes = (duration) =>
  duration === 'day' ? OPENING_HOURS.close - OPENING_HOURS.open : Number(duration) * 60

export function reserveSlot({ court, date, time, duration }) {
  const start = duration === 'day' ? OPENING_HOURS.open : minutesOf(time)
  writeJSON(SLOTS, [...loadSlots(), { court, date, start, minutes: durationMinutes(duration) }])
}

// Start times still free for this court, day and duration (past times today are left out too)
export function freeStartTimes(court, date, duration) {
  const taken = loadSlots().filter((slot) => slot.court === court && slot.date === date)
  const now = new Date()
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  const length = durationMinutes(duration)
  const candidates = duration === 'day' ? [START_TIMES[0]] : START_TIMES
  return candidates.filter((time) => {
    const start = duration === 'day' ? OPENING_HOURS.open : minutesOf(time)
    const end = start + length
    if (end > OPENING_HOURS.close) return false
    if (isToday(date) && start <= nowMinutes) return false
    return taken.every((slot) => end <= slot.start || start >= slot.start + slot.minutes)
  })
}

// Start times free on at least one court (the homepage booking bar, where no court is chosen yet)
export const freeTimesOnAnyCourt = (courts, date, duration = '1') =>
  [...new Set(courts.flatMap((court) => freeStartTimes(court, date, duration)))]
    .sort((a, b) => minutesOf(a) - minutesOf(b))
