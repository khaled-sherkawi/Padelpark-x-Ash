// Browser-only account state (session, profile, membership, bookings, stamps). Replace with your API later.
import { useEffect, useState } from 'react'
import { writeJSON, readJSON, removeKey } from './storage.js'

const get = readJSON
const set = writeJSON
const notify = () => window.dispatchEvent(new Event('pp-account'))

// ---- session & users ----
export const getSession = () => get('pp-session', null)
const users = () => get('pp-users', {})
const saveUsers = (u) => set('pp-users', u)

export function signUp({ name, email, password }) {
  const u = users(); const key = email.toLowerCase()
  if (u[key]) return 'An account with this email already exists.'
  u[key] = { name, password, phone: '', photo: '' }; saveUsers(u)
  set('pp-session', { name, email: key }); notify(); return ''
}
export function signIn(email, password) {
  const user = users()[email.toLowerCase()]
  if (!user || user.password !== password) return null
  set('pp-session', { name: user.name, email: email.toLowerCase() }); notify(); return user
}
export function signOut() { removeKey('pp-session'); notify() }

export function getProfile() {
  const s = getSession(); if (!s) return { phone: '', photo: '' }
  const u = users()[s.email] || {}
  return { name: s.name, email: s.email, phone: u.phone || '', photo: u.photo || '' }
}
export function updateProfile(patch) {
  const s = getSession(); if (!s) return
  const u = users(); u[s.email] = { ...(u[s.email] || {}), ...patch }; saveUsers(u)
  if (patch.name) set('pp-session', { ...s, name: patch.name })
  notify()
}
export function changePassword(current, next) {
  const s = getSession(); if (!s) return 'Please log in first.'
  const u = users(); const me = u[s.email]
  if (!me || me.password !== current) return 'Your current password is incorrect.'
  if (next.length < 6) return 'New password must be at least 6 characters.'
  me.password = next; saveUsers(u); return ''
}

// re-renders when the account changes (login, logout, profile edits) in this tab or another
export function useAccount() {
  const read = () => ({ session: getSession(), profile: getProfile() })
  const [state, setState] = useState(read)
  useEffect(() => {
    const on = () => setState(read())
    window.addEventListener('pp-account', on); window.addEventListener('storage', on)
    return () => { window.removeEventListener('pp-account', on); window.removeEventListener('storage', on) }
  }, [])
  return state
}

// ---- per-member data: everything below belongs to the logged-in member only ----
const mine = (k) => { const s = getSession(); return s ? `${k}:${s.email}` : null }
const getMine = (k, d) => { const key = mine(k); return key ? get(key, d) : d }
const setMine = (k, v) => { const key = mine(k); if (key) { set(key, v); notify() } }

// ---- membership ----
export const TIERS = {
  'Social Member': { sub: 'For the social players.', month: 19, year: 199, save: 'save 17%', perks: ['For the social players.', 'Community Access', 'Member-only Invitations', 'Ash Lounge offers (10% off)', 'Birthday Surprise'] },
  'Player Member': { sub: 'For the regular players.', month: 39, year: 399, save: 'save 15%', perks: ['All social benefits', 'Priority court booking', 'Special courts rates (15% off)', 'Monthly Ash Lounge drink (free drink) ', 'Tournament access'] },
  'Elite Member': { sub: 'For the ultimate experience', month: 69, year: 699, save: 'save 15%', perks: ['All player benefits', 'Premium booking privileges', 'Guest passes (2 per month)', 'VIP event invitations', 'Exclusive club merchandise ( welcome kit)'] },
}
export const getPlan = () => getMine('pp-membership', null)
export const savePlan = (p) => setMine('pp-membership', p)
export function joinPlan(tier, billing = 'month') {
  const now = new Date(); const next = new Date(now)
  if (billing === 'year') next.setFullYear(next.getFullYear() + 1); else next.setMonth(next.getMonth() + 1)
  const iso = (d) => d.toISOString().slice(0, 10)
  const plan = { tier, billing, since: iso(now), next: iso(next), cancelled: false }
  savePlan(plan); return plan
}
export const fmtDate = (iso) => {
  const d = new Date(iso + 'T12:00:00')
  return `${d.toLocaleString('en-US', { month: 'long' })} ${d.getDate()} ${d.getFullYear()}`
}

// ---- bookings, stamps and points ----
// every confirmed booking: +1 stamp (8 stamps = a free drink) and +50 loyalty points
export const POINTS_PER_BOOKING = 50
export const FREE_DAY_AT = 300
export const getBookings = () => getMine('pp-bookings', [])
export const getStamps = () => getMine('pp-stamps', 0)
export const getPoints = () => getMine('pp-points', 0)
export function addBooking(b) {
  if (!getSession()) return []
  const list = [b, ...getBookings()]
  setMine('pp-bookings', list)
  setMine('pp-stamps', (getStamps() + 1) % 9)
  setMine('pp-points', getPoints() + POINTS_PER_BOOKING)
  return list
}
export function redeem(points) {
  if (getPoints() < points) return false
  setMine('pp-points', getPoints() - points); return true
}
export const tierFor = (pts) => (pts >= 600 ? 'Gold' : pts >= 300 ? 'Silver' : 'Bronze')

// ---- drinks orders (Ash Lounge) ----
export const getOrders = () => getMine('pp-orders', [])
export const addOrder = (o) => setMine('pp-orders', [o, ...getOrders()])

export const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || '')
// No mail server yet: returns the snackbar text a real reset flow would show
export const forgotPassword = (email) => (emailOk(email)
  ? `We sent a password reset link to ${email}. Check your inbox`
  : 'Enter your email above, then tap Forgot password? again')

// Receipt numbers never repeat: date + a running number kept on this device, e.g. PP-261207-0003
export function nextReceiptNo(prefix) {
  const n = readJSON('pp-receipt-seq', 0) + 1
  writeJSON('pp-receipt-seq', n)
  const d = new Date()
  return `${prefix}-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(n).padStart(4, '0')}`
}
