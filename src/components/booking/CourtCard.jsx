// One court to choose: name, photo, hourly and daily price, and the Select button
import { imageUrl } from '../../utils/images.js'
import styles from './CourtCard.module.css'

function Price({ amount, unit }) {
  return <span className={styles.price}><strong>${amount}</strong>/{unit}</span>
}

export default function CourtCard({ court, selected, onSelect }) {
  return (
    <article className={`${styles.card} ${selected ? styles.selected : ''}`}>
      <h3 className={styles.name}>{court.name}</h3>
      <img className={styles.photo} src={imageUrl(court.photo)} alt={court.name} />
      <div className={styles.prices}>
        <Price amount={court.pricePerHour} unit="hour" />
        <span className={styles.divider} />
        <Price amount={court.pricePerDay} unit="day" />
      </div>
      <button type="button" className={styles.select} onClick={onSelect} aria-pressed={selected}>
        {selected ? 'Selected ✓' : 'Select'}
      </button>
    </article>
  )
}
