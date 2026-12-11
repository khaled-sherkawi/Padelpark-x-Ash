// "Your words, our passion": reviews from the courts and from Ash Lounge
import { useState } from 'react'
import { REVIEW_PLACES } from '../../data/reviews.js'
import { useReviews } from '../../hooks/useReviews.js'
import ReviewCarousel from '../reviews/ReviewCarousel.jsx'
import BlurredBall from '../ui/BlurredBall.jsx'
import SegmentedControl from '../ui/SegmentedControl.jsx'
import styles from './ReviewsSection.module.css'

export default function ReviewsSection() {
  const [place, setPlace] = useState('court')
  const reviews = useReviews(place)

  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.content}>
        <header className={styles.header}>
          <h2 className={styles.title}>Your Words <span>Our Passion</span></h2>
          <SegmentedControl label="Reviews" options={REVIEW_PLACES} value={place} onChange={setPlace} />
        </header>
        <span className={styles.bigWord} aria-hidden="true">COURTS</span>
        <BlurredBall size={96} style={{ left: 946, top: 101 }} className={`${styles.decoration} ${styles.ballOne}`} />
        <BlurredBall size={50} style={{ left: 162, top: 175 }} className={`${styles.decoration} ${styles.ballTwo}`} />
        <BlurredBall size={81} style={{ left: 1016, top: 373 }} className={`${styles.decoration} ${styles.ballThree}`} />
        <ReviewCarousel key={place} reviews={reviews} startIndex={place === 'court' ? 1 : 0} />
      </div>
    </section>
  )
}
