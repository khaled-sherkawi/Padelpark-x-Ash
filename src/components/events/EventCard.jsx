// One upcoming event: photo with its category and date, title, time, price, spots and the two buttons
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { dateParts, isRegistered, spotsLeft, spotsText, takenShare } from '../../services/eventService.js'
import { imageUrl } from '../../utils/images.js'
import { CategoryPill, DateBadge, SpotsBar } from './EventBits.jsx'
import styles from './EventCard.module.css'

export default function EventCard({ event, onViewMore, style }) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const registered = isRegistered(event.id, user?.email)
  const soldOut = spotsLeft(event) === 0

  return (
    <article className={styles.card} style={style}>
      <div className={styles.photo}>
        <img src={imageUrl(event.image)} alt="" style={event.imagePosition ? { objectPosition: event.imagePosition } : undefined} />
        <CategoryPill className={styles.category}>{event.category}</CategoryPill>
        <DateBadge date={event.date} className={styles.badge} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{event.title}</h3>
        <p className={styles.meta}>{dateParts(event.date).weekdayShort} · {event.time}&nbsp; · &nbsp;{event.level}</p>
        <p className={styles.price}>{event.priceLabel}</p>
        <SpotsBar share={takenShare(event)} />
        <p className={styles.spots}>{spotsText(event)}</p>
        <div className={styles.actions}>
          <button type="button" className={styles.more} onClick={() => onViewMore(event)}>View More</button>
          <button type="button" className={`${styles.register} ${registered ? styles.done : ''}`} disabled={soldOut && !registered}
            onClick={() => navigate(`/events/${event.id}/register`)}>
            {registered ? 'Registered ✓' : soldOut ? 'Sold out' : 'Register'}
          </button>
        </div>
      </div>
    </article>
  )
}
