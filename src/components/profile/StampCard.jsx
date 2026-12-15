// "Sip. Stamp. Repeat" card (Figma "Stamp card", 520 x 400): a grey card turned 3 degrees over a lime one,
// 8 green circles and a tennis-ball stamp for each court booking (8 = a free drink)
import { imageUrl } from '../../utils/images.js'
import styles from './StampCard.module.css'

const ordinal = (n) => `${n}${['th', 'st', 'nd', 'rd'][(n % 100 - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th'}`

export default function StampCard({ stamps }) {
  const nextVisit = Math.min(stamps + 1, 9)
  return (
    <div className={styles.stampCard} role="img" aria-label={`${stamps} of 8 stamps collected`}>
      <span className={styles.shadow} />
      <div className={styles.card}>
        <p className={styles.title}>Sip. Stamp. Repeat</p>
        <p className={styles.next}>{stamps >= 8 ? 'your next sip is on us!' : `your ${ordinal(nextVisit)} on us`}</p>
        <span className={styles.sticker}>ash</span>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className={styles.circle} style={{ left: 50 + (i % 4) * 110, top: i < 4 ? 122 : 206 }}>
            {i < stamps && <img src={imageUrl('profile/stamp-ball.png')} alt="" style={{ animationDelay: `${i * 0.06}s` }} />}
          </span>
        ))}
      </div>
    </div>
  )
}
