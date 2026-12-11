// Reviews shown in the reviews carousel. Court tab: visitors' court reviews, then the club's own reviews.
// Ash Lounge tab: visitors' Ash Lounge reviews, then the lounge's own reviews.
import { useEffect, useState } from 'react'
import { getReviews, REVIEWS_CHANGED } from '../services/reviewService.js'
import { CLUB_REVIEWS, LOUNGE_REVIEWS } from '../data/reviews.js'

const read = (place) => (place === 'court' ? [...getReviews('court'), ...CLUB_REVIEWS] : [...getReviews('ash'), ...LOUNGE_REVIEWS])

export function useReviews(place) {
  const [reviews, setReviews] = useState(() => read(place))
  useEffect(() => {
    const update = () => setReviews(read(place))
    update()
    window.addEventListener(REVIEWS_CHANGED, update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener(REVIEWS_CHANGED, update)
      window.removeEventListener('storage', update)
    }
  }, [place])
  return reviews
}
