// Stamps, points and court bookings of the signed-in member.
// Every confirmed booking gives 1 stamp (8 stamps = a free drink) and 50 loyalty points.
import { readJSON, writeJSON, memberKey } from './storage.js'
import { normalizeBooking } from './bookingService.js'

export const POINTS_PER_BOOKING = 50
export const FREE_DAY_POINTS = 300
export const STAMPS_PER_CARD = 8

const read = (email, key, fallback) => (email ? readJSON(memberKey(key, email), fallback) : fallback)
const write = (email, key, value) => writeJSON(memberKey(key, email), value)

export const getBookings = (email) => read(email, 'pp-bookings', []).map(normalizeBooking)
export const getStamps = (email) => read(email, 'pp-stamps', 0)
export const getPoints = (email) => read(email, 'pp-points', 0)
export const getOrders = (email) => read(email, 'pp-orders', [])

export function recordBooking(email, booking) {
  write(email, 'pp-bookings', [booking, ...getBookings(email)])
  write(email, 'pp-stamps', (getStamps(email) + 1) % (STAMPS_PER_CARD + 1))
  write(email, 'pp-points', getPoints(email) + POINTS_PER_BOOKING)
}

export function recordOrder(email, order) {
  write(email, 'pp-orders', [order, ...getOrders(email)])
}

export function spendPoints(email, points) {
  if (getPoints(email) < points) return false
  write(email, 'pp-points', getPoints(email) - points)
  return true
}

export const tierFor = (points) => (points >= 600 ? 'Gold' : points >= 300 ? 'Silver' : 'Bronze')

// points earned outside court bookings (event registrations)
export function addPoints(email, points) {
  if (!email || points <= 0) return
  write(email, 'pp-points', getPoints(email) + points)
}

// discount members get on event entries, by loyalty tier
export const TIER_DISCOUNT = { Bronze: 0.05, Silver: 0.1, Gold: 0.15 }
