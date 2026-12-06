// Browser-only account state (session, membership, booking). Replace with your API later.
const get = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } }
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } }

export const getSession = () => get('pp-session', null)

export const TIERS = {
  'Social Member': { sub: 'For the social players.', month: 19, year: 199, perks: ['For the social players.', 'Community Access', 'Member-only Invitations', 'Ash Lounge offers (10% off)', 'Birthday Surprise'] },
  'Player Member': { sub: 'For the regular players.', month: 39, year: 399, perks: ['All social benefits', 'Priority court booking', 'Special courts rates (15% off)', 'Monthly Ash Lounge drink (free drink) ', 'Tournament access'] },
  'Elite Member': { sub: 'For the ultimate experience', month: 69, year: 699, perks: ['All player benefits', 'Premium booking privileges', 'Guest passes (2 per month)', 'VIP event invitations', 'Exclusive club merchandise ( welcome kit)'] },
}

// The Profile design shows an Elite yearly plan due December 2 2027
const DEFAULT_PLAN = { tier: 'Elite Member', billing: 'year', since: '2026-12-02', next: '2027-12-02', cancelled: false }
export const getPlan = () => get('pp-membership', DEFAULT_PLAN)
export const savePlan = (p) => set('pp-membership', p)

export function joinPlan(tier, billing = 'month') {
  const now = new Date()
  const next = new Date(now)
  if (billing === 'year') next.setFullYear(next.getFullYear() + 1)
  else next.setMonth(next.getMonth() + 1)
  const iso = (d) => d.toISOString().slice(0, 10)
  const plan = { tier, billing, since: iso(now), next: iso(next), cancelled: false }
  savePlan(plan)
  return plan
}

export const fmtDate = (iso) => {
  const d = new Date(iso + 'T12:00:00')
  return `${d.toLocaleString('en-US', { month: 'long' })} ${d.getDate()} ${d.getFullYear()}`
}

export const getBookings = () => get('pp-bookings', [])
export const addBooking = (b) => { const list = [b, ...getBookings()]; set('pp-bookings', list); return list }
