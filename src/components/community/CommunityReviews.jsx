// "Our reviews" on Community: the bigger reviews carousel over the player photo
import { useReviews } from '../../hooks/useReviews.js'
import { imageUrl } from '../../utils/images.js'
import ReviewCarousel from '../reviews/ReviewCarousel.jsx'
import SegmentedControl from '../ui/SegmentedControl.jsx'
import { REVIEW_PLACES } from '../../data/reviews.js'
import styles from './CommunityReviews.module.css'

// `resetKey` changes after a review is saved, so the carousel starts again on the newest review
export default function CommunityReviews({ place, onPlaceChange, resetKey }) {
  const reviews = useReviews(place)
  const startIndex = resetKey ? 0 : place === 'court' ? 1 : 0
  return (
    <section id="reviews" className={styles.section} style={{ backgroundImage: `url(${imageUrl('community/reviews-player.png')})` }}>
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <h2 className={styles.title}>Our reviews</h2>
            <p className={styles.subtitle}>Our customers love it. You will love it too.</p>
          </div>
          <SegmentedControl label="Reviews" options={REVIEW_PLACES} value={place} onChange={onPlaceChange} size="small" className={styles.tabs} />
        </header>
      </div>
      <span className={styles.bigWord} aria-hidden="true">COURTS</span>
      <ReviewCarousel key={`${place}-${resetKey}`} reviews={reviews} size="large" startIndex={startIndex} />
    </section>
  )
}
