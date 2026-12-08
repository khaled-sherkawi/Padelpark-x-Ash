import { useEffect, useState } from 'react'
import { writeJSON, readJSON } from './storage.js'

// Review text taken from the Figma design (reviews section on Homepage and Community)
export const REVIEWS = [
  { name: 'Omar S.', text: 'Clean courts, great lighting at night and booking takes less than a minute.', bold: 'The waitlist got us a slot the same evening.', stars: 5 },
  { name: 'Karim H.', text: 'Booked a court at 9pm and it was ready the second we walked in. Lights, glass and surface are all top level.', bold: 'Best padel night we have had in a long time.', stars: 5 },
  { name: 'Nour A.', text: 'Joined a match as a total beginner and everyone was patient. The coach’s tips after the game were gold.', bold: 'Already booked my next one.', stars: 5 },
]

// Reviews visitors write in the "Review us" form (Community page): place is 'court' or 'ash'
const KEYS = { court: 'pp-court-reviews', ash: 'pp-reviews' }
const load = (place) => readJSON(KEYS[place], [])
// "Yasmine El Hariri" -> "Yasmine E." like the design's "Karim H."
export const shortName = (full) => {
  const p = full.trim().split(/\s+/)
  return p.length > 1 ? `${p[0]} ${p[p.length - 1][0].toUpperCase()}.` : p[0]
}
// Members keep one review per business (court / Ash Lounge): saving again updates it in place.
// Guests' reviews are simply added.
export const findMyReview = (place, email) => (email ? load(place).find((x) => x.owner === email) : undefined)
export function saveReview(place, r) {
  const old = load(place)
  const i = r.owner ? old.findIndex((x) => x.owner === r.owner) : -1
  const list = i >= 0 ? old.map((x, k) => (k === i ? { ...r, id: x.id, edited: Date.now() } : x)) : [r, ...old]
  writeJSON(KEYS[place], list)
  window.dispatchEvent(new Event('pp-reviews'))
}
// court tab: visitors' court reviews first, then the three from the design; ash tab: visitors' Ash Lounge reviews
export function useReviewList(tab) {
  const read = () => (tab === 'court' ? [...load('court'), ...REVIEWS] : load('ash'))
  const [list, setList] = useState(read)
  useEffect(() => {
    setList(read())
    const on = () => setList(read())
    window.addEventListener('pp-reviews', on); window.addEventListener('storage', on)
    return () => { window.removeEventListener('pp-reviews', on); window.removeEventListener('storage', on) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab])
  return list
}
