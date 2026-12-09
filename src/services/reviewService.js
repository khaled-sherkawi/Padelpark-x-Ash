// Reviews written in the "Review us" form. place: 'court' or 'ash'.
// Members keep one review per place (saving again updates it); guests' reviews are added.
import { readJSON, writeJSON } from './storage.js'

const KEYS = { court: 'pp-court-reviews', ash: 'pp-reviews' }
export const REVIEWS_CHANGED = 'pp-reviews'

export const getReviews = (place) => readJSON(KEYS[place], [])

export const findMemberReview = (place, email) =>
  email ? getReviews(place).find((review) => review.owner === email) : undefined

export function saveReview(place, review) {
  const reviews = getReviews(place)
  const index = review.owner ? reviews.findIndex((r) => r.owner === review.owner) : -1
  const next = index >= 0
    ? reviews.map((r, i) => (i === index ? { ...review, id: r.id, edited: Date.now() } : r))
    : [review, ...reviews]
  writeJSON(KEYS[place], next)
  window.dispatchEvent(new Event(REVIEWS_CHANGED))
}
