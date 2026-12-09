// Reviews carousel: the current review in the middle, the previous and next ones faded on each side,
// arrows with "2 of 3" and a progress line. size "large" is the bigger Community version.
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCarousel } from '../../hooks/useCarousel.js'
import ReviewCard from './ReviewCard.jsx'
import styles from './ReviewCarousel.module.css'

function positionOf(index, current, count) {
  const distance = (index - current + count) % count
  if (distance === 0) return 'center'
  if (distance === 1) return 'right'
  if (distance === count - 1 && count > 2) return 'left'
  return 'hidden'
}

export default function ReviewCarousel({ reviews, size = 'regular', startIndex = 0 }) {
  const count = reviews.length
  const { index, setIndex, next, previous, pauseProps } = useCarousel(count, { autoplayMs: 5000, startIndex })
  const touchStart = useRef(null)

  // a sideways swipe on the cards moves to the next or previous review
  const swipeProps = {
    onTouchStart: (event) => { touchStart.current = event.touches[0].clientX },
    onTouchEnd: (event) => {
      if (touchStart.current === null) return
      const distance = event.changedTouches[0].clientX - touchStart.current
      if (Math.abs(distance) > 40) (distance < 0 ? next : previous)()
      touchStart.current = null
    },
  }

  if (!count) {
    return (
      <div className={`${styles.carousel} ${styles[size]}`}>
        <div className={styles.empty}>
          <p>No Ash Lounge reviews yet. <br />Be the first to share yours!</p>
          <Link to="/community#review-us" className={styles.emptyLink}>Write a review</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.carousel} ${styles[size]}`} {...pauseProps}>
      <div className={styles.cards} {...swipeProps}>
        {reviews.map((review, i) => (
          <ReviewCard key={review.id} review={review} position={positionOf(i, index, count)} onSelect={() => setIndex(i)} />
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} aria-label="Previous review" onClick={previous} disabled={count < 2}>
          <svg viewBox="0 0 35 35" aria-hidden="true"><path d="M19.8 22.4l-5.1-5.1 5.1-5.2" /></svg>
        </button>
        <span className={styles.counter}>{index + 1} of {count}</span>
        <button type="button" className={styles.arrow} aria-label="Next review" onClick={next} disabled={count < 2}>
          <svg viewBox="0 0 35 35" aria-hidden="true"><path d="M16 22.4l5.2-5.1-5.2-5.2" /></svg>
        </button>
      </div>
      <div className={styles.progress} aria-hidden="true">
        <span style={{ width: `${100 / count}%`, left: `${(100 / count) * index}%` }} />
      </div>
    </div>
  )
}
