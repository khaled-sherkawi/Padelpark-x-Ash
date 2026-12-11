// "Your words, our passion": reviews from the courts and from Ash Lounge.
// Desktop follows the Figma component (1440 x 701): heading, tabs, the big word behind, decorations,
// the review cards and the grass edge. The Ash Lounge tab switches to cream with coffee beans.
import { useState } from 'react'
import { REVIEW_PLACES } from '../../data/reviews.js'
import { useReviews } from '../../hooks/useReviews.js'
import { imageUrl } from '../../utils/images.js'
import ReviewCarousel from '../reviews/ReviewCarousel.jsx'
import BlurredBall from '../ui/BlurredBall.jsx'
import SegmentedControl from '../ui/SegmentedControl.jsx'
import styles from './ReviewsSection.module.css'

// decorations at their Figma places (x, y, width)
const BALLS = [
  { x: 1132, y: 133, size: 115 },
  { x: 188, y: 222, size: 60 },
  { x: 220, y: 552, size: 97 },
  { x: 1216, y: 460, size: 97 },
]
const BEANS = [
  { image: 'reviews/bean-2.png', x: 204, y: 196, width: 72 },
  { image: 'reviews/bean-4.png', x: 1129, y: 113, width: 146 },
  { image: 'reviews/bean-1.png', x: 204, y: 519, width: 149 },
  { image: 'reviews/bean-3.png', x: 1191, y: 421, width: 158 },
]

export default function ReviewsSection() {
  const [place, setPlace] = useState('court')
  const reviews = useReviews(place)
  const lounge = place === 'ash'

  return (
    <section id="reviews" className={`${styles.section} ${lounge ? styles.lounge : ''}`}>
      <div className={styles.stage}>
        <h2 className={styles.title}>Your Words <span>Our Passion</span></h2>
        <SegmentedControl label="Reviews" options={REVIEW_PLACES} value={place} onChange={setPlace} size="small" className={styles.tabs} />
        <span className={styles.bigWord} aria-hidden="true">{lounge ? 'LOUNGE' : 'COURTS'}</span>
        {lounge
          ? BEANS.map((bean, i) => (
            <img key={bean.image} className={`${styles.bean} ${styles[`bean${i + 1}`]}`} src={imageUrl(bean.image)} alt=""
              style={{ left: bean.x, top: bean.y, width: bean.width }} />
          ))
          : BALLS.map((ball, i) => (
            <BlurredBall key={i} size={ball.size} style={{ left: ball.x, top: ball.y }} className={`${styles.ball} ${styles[`ball${i + 1}`]}`} />
          ))}
        <div className={styles.carousel}>
          <ReviewCarousel key={place} reviews={reviews} size="home" startIndex={0} />
        </div>
      </div>
      <span className={styles.grass} aria-hidden="true" />
    </section>
  )
}
