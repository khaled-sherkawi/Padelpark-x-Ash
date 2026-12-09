// "Sip. Stamp. Repeat" card: 8 circles, a tennis-ball stamp for each court booking (8 = a free drink)
import { imageUrl } from '../../utils/images.js'
import styles from './StampCard.module.css'

const ordinal = (n) => `${n}${['th', 'st', 'nd', 'rd'][(n % 100 - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th'}`

export default function StampCard({ stamps }) {
  const nextVisit = Math.min(stamps + 1, 9)
  return (
    <div className={styles.stampCard} role="img" aria-label={`${stamps} of 8 stamps collected`}>
      <span className={styles.outline} />
      <div className={styles.card}>
        <p className={styles.title}>Sip. Stamp. Repeat</p>
        <p className={styles.next}>{stamps >= 8 ? 'your next sip is on us!' : `your ${ordinal(nextVisit)} on us`}</p>
        <div className={styles.circles}>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={styles.circle}>
              {i < stamps && <img src={imageUrl('profile/stamp-ball.png')} alt="" style={{ animationDelay: `${i * 0.06}s` }} />}
            </span>
          ))}
        </div>
      </div>
      <img className={styles.sticker} src={imageUrl('profile/stamp-ash-sticker.png')} alt="" />
    </div>
  )
}
