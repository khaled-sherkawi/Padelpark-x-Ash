// Small pieces every event card shares: the lime category pill, the green date badge and the spots bar
import { dateParts } from '../../services/eventService.js'
import styles from './EventBits.module.css'

export function CategoryPill({ children, className = '' }) {
  return <span className={`${styles.category} ${className}`}>{children}</span>
}

// size "card" = 52x63 badge on event cards, "large" = 59x73 badge on the "Next up" card
export function DateBadge({ date, size = 'card', className = '' }) {
  const { day, monthShort } = dateParts(date)
  return (
    <span className={`${styles.badge} ${styles[size]} ${className}`} aria-label={`${Number(day)} ${monthShort}`}>
      <span className={styles.day}>{day}</span>
      <span className={styles.month}>{monthShort}</span>
    </span>
  )
}

export function SpotsBar({ share, size = 'card' }) {
  return (
    <span className={`${styles.bar} ${styles[`bar_${size}`]}`} aria-hidden="true">
      <span className={styles.fill} style={{ width: `${Math.round(share * 1000) / 10}%` }} />
    </span>
  )
}

// round green arrow button of the month switcher (lime chevron inside)
export function MonthArrow({ direction }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="#014d3c" />
      <path d={direction === 'left' ? 'M21 12l-6 6 6 6' : 'M16 12l6 6-6 6'} fill="none" stroke="#aed138" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
