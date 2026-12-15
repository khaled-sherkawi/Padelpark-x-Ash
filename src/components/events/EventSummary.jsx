// Green event card from the registration page (Figma "Summary card"): photo, details and what's included.
// `children` goes at the bottom (prices on the registration page, buttons in the "View More" pop-up).
import { EVENT_LOCATION } from '../../data/events.js'
import { longDate } from '../../services/eventService.js'
import { imageUrl } from '../../utils/images.js'
import { CategoryPill, DateBadge } from './EventBits.jsx'
import styles from './EventSummary.module.css'

export function InfoRow({ label, value }) {
  return (
    <div className={styles.row}>
      <span className={styles.rowLabel}>{label}</span>
      <span className={styles.rowValue}>{value}</span>
    </div>
  )
}

export default function EventSummary({ event, className = '', children }) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.photo}>
        <img src={imageUrl(event.image)} alt="" />
        <CategoryPill className={styles.category}>{event.category}</CategoryPill>
        <DateBadge date={event.date} className={styles.badge} />
      </div>
      <div className={styles.info}>
        <h2 className={styles.title}>{event.title}</h2>
        <InfoRow label="Date" value={longDate(event.date)} />
        <InfoRow label="Time" value={`${event.time} – ${event.endTime}`} />
        <InfoRow label="Location" value={EVENT_LOCATION} />
        <InfoRow label="Format" value={event.format} />
        <hr className={styles.rule} />
        <h3 className={styles.included}>What's included</h3>
        <ul className={styles.list}>
          {event.included.map((item) => (
            <li key={item} className={styles.item}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="9" fill="#aed138" /><path d="M5.5 9.2l2.3 2.2 4.7-4.8" fill="none" stroke="#014d3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {item}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  )
}

export { styles as summaryStyles }
