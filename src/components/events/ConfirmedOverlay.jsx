// Full-screen "Confirmed" moment after registering: a green screen fades in, a lime tick draws itself,
// then the page glides back to the Events page (or straight away with the button).
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { longDate } from '../../services/eventService.js'
import styles from './ConfirmedOverlay.module.css'

export const CONFIRM_DURATION = 3600

export default function ConfirmedOverlay({ registration, event, onDone }) {
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = setTimeout(onDone, CONFIRM_DURATION)
    const skip = (e) => { if (e.key === 'Escape' || e.key === 'Enter') onDone() }
    document.addEventListener('keydown', skip)
    return () => { clearTimeout(timer); document.removeEventListener('keydown', skip); document.body.style.overflow = previous }
  }, [onDone])

  return createPortal(
    <div className={styles.overlay} role="alertdialog" aria-modal="true" aria-labelledby="confirmed-title" aria-describedby="confirmed-text">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.content}>
        <svg className={styles.tick} width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
          <circle className={styles.circle} cx="66" cy="66" r="60" fill="none" stroke="#aed138" strokeWidth="6" />
          <path className={styles.check} d="M40 68l18 18 36-38" fill="none" stroke="#aed138" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2 id="confirmed-title" className={styles.title}>Confirmed!</h2>
        <p id="confirmed-text" className={styles.event}>
          {event.title}<span className={styles.dot}> · </span><span className={styles.nowrap}>{longDate(event.date)}</span><span className={styles.dot}> · </span><span className={styles.nowrap}>{event.time}</span>
        </p>
        <p className={styles.note}>
          {registration.team ? `${registration.teamName || 'Your team'} is in.` : 'Your spot is saved.'} We sent the details to {registration.email}.
          {registration.payment === 'door' && registration.total > 0 ? ` Pay $${registration.total.toFixed(2)} at the front desk.` : ''}
          {registration.points > 0 ? ` +${registration.points} loyalty points added.` : ''}
        </p>
        <button type="button" className={styles.back} onClick={onDone}>Back to Events</button>
        <span className={styles.progress} aria-hidden="true"><span style={{ animationDuration: `${CONFIRM_DURATION}ms` }} /></span>
      </div>
    </div>,
    document.body,
  )
}
