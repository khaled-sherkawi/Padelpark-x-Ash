// "Review us": choose the court or Ash Lounge, then write a review. The big background words
// and the photo on the right follow the chosen tab.
import { REVIEW_PLACES } from '../../data/reviews.js'
import { imageUrl } from '../../utils/images.js'
import SegmentedControl from '../ui/SegmentedControl.jsx'
import ReviewForm from './ReviewForm.jsx'
import styles from './ReviewUsSection.module.css'

const BY_PLACE = {
  court: { word: 'PADELPARK', line: 'Played on our courts? Tell us how it went.', photo: 'community/padel-racket-pour.png' },
  ash: { word: 'ASHLOUNGE', line: 'Been to Ash Lounge? Tell us what you think.', photo: 'community/espresso-pour.png' },
}

export default function ReviewUsSection({ place, onPlaceChange, onSaved }) {
  const { word, line, photo } = BY_PLACE[place]
  return (
    <section id="review-us" className={styles.section}>
      <div className={styles.words} aria-hidden="true">
        <span className={styles.word}>{word}</span>
        <span className={`${styles.word} ${styles.mirrored}`}>{word}</span>
      </div>
      <img key={photo} className={styles.photo} src={imageUrl(photo)} alt="" />
      <div className={styles.content}>
        <h2 className={styles.title}>review us</h2>
        <div className={styles.lineRow}>
          <p className={styles.line}>{line}</p>
          <SegmentedControl label="What are you reviewing?" options={REVIEW_PLACES} value={place} onChange={onPlaceChange} />
        </div>
        <ReviewForm place={place} onSaved={onSaved} />
      </div>
    </section>
  )
}
