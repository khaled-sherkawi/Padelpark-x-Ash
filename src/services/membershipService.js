// The member's plan (Social, Player or Elite), saved per member
import { readJSON, writeJSON, memberKey } from './storage.js'
import { addMonths, addYears, toIsoDate } from '../utils/dates.js'

const KEY = 'pp-membership'

export const getPlan = (email) => (email ? readJSON(memberKey(KEY, email), null) : null)
export const savePlan = (email, plan) => writeJSON(memberKey(KEY, email), plan)

export function joinPlan(email, tier, billing = 'month') {
  const today = new Date()
  const renews = billing === 'year' ? addYears(today, 1) : addMonths(today, 1)
  const plan = { tier, billing, since: toIsoDate(today), next: toIsoDate(renews), cancelled: false }
  savePlan(email, plan)
  return plan
}
