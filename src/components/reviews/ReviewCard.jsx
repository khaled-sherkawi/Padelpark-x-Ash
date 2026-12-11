// One review: the reviewer's photo on top, stars, the review, a highlighted line and their name.
// position: "center" (the big card), "left" / "right" (smaller faded cards) or "hidden".
import { imageUrl } from '../../utils/images.js'
import Avatar from '../ui/Avatar.jsx'
import { StarIcon } from '../ui/Icons.jsx'
import { shortName } from '../../utils/names.js'
import styles from './ReviewCard.module.css'

export default function ReviewCard({ review, position, onSelect }) {
  const isSide = position === 'left' || position === 'right'
  const photo = review.mine ? review.photo : imageUrl('people/reviewer.png')
  const stars = review.stars || 5
  return (
    <article className={`${styles.card} ${styles[position]}`} aria-hidden={position !== 'center'}
      onClick={isSide ? onSelect : undefined}>
      <Avatar className={styles.avatar} name={review.name} photo={photo} size={70} />
      <div className={styles.stars} aria-label={`${stars} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) => <span key={n} className={styles.star} style={{ opacity: n <= stars ? 1 : 0.25 }}><StarIcon /></span>)}
      </div>
      <div className={styles.text}>
        <p>{review.text}</p>
        {review.highlight && <p className={styles.highlight}>{review.highlight}</p>}
      </div>
      <span className={styles.name}>{shortName(review.name)}</span>
    </article>
  )
}
