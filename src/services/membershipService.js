// The member's plan (Social, Player or Elite), saved per member
import { readJSON, writeJSON, memberKey } from './storage.js'
import { addMonths, addYears, toIsoDate } from '../utils/dates.js'
import { PLANS } from '../data/plans.js'

const KEY = 'pp-membership'

// a saved plan whose tier is not one of ours (old or damaged data) counts as no plan, so the profile still opens
export function getPlan(email) {
  const plan = email ? readJSON(memberKey(KEY, email), null) : null
  return plan && PLANS.some((option) => option.name === plan.tier) ? plan : null
}
export const savePlan = (email, plan) => writeJSON(memberKey(KEY, email), plan)

export function joinPlan(email, tier, billing = 'month') {
  const today = new Date()
  const renews = billing === 'year' ? addYears(today, 1) : addMonths(today, 1)
  const plan = { tier, billing, since: toIsoDate(today), next: toIsoDate(renews), cancelled: false }
  savePlan(email, plan)
  return plan
}
