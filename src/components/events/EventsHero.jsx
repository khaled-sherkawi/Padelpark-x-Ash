// "Events at the park / Play. Sip. Celebrate.": intro, buttons, numbers and the next event's card
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { dateParts, isRegistered, nextEvent, spotsLeft, spotsText, takenShare } from '../../services/eventService.js'
import { imageUrl } from '../../utils/images.js'
import { DateBadge, SpotsBar } from './EventBits.jsx'
import styles from './EventsHero.module.css'

const STATS = [
  { value: '24+', label: 'events / month' },
  { value: '1,200+', label: 'players joined' },
  { value: '4', label: 'event types' },
]

export const HOST_LINK = 'mailto:Padelpark.lb@outlook.com?subject=Hosting%20an%20event%20at%20Padel%20Park%20%C3%97%20Ash'

export default function EventsHero() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const event = nextEvent()
  const { weekday } = dateParts(event.date)
  const registered = isRegistered(event.id, user?.email)
  const soldOut = spotsLeft(event) === 0

  return (
    <section className={styles.hero} style={{ '--hero-photo': `url(${imageUrl('events/hero-match.jpg')})` }}>
      <div className={styles.content}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Events at the park</h1>
          <img className={styles.script} src={imageUrl('events/script-play-sip-celebrate.png')} alt="Play. Sip. Celebrate." />
          <p className={styles.copy}>Tournaments, social nights, clinics and Ash Lounge specials. Find your next night out on court and save your spot in seconds.</p>
          <div className={styles.buttons}>
            <button type="button" className={styles.browse} onClick={() => document.getElementById('upcoming')?.scrollIntoView({ behavior: 'smooth' })}>Browse Events</button>
            <a className={styles.host} href={HOST_LINK}>Host an Event</a>
          </div>
          <dl className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.value}>{stat.value}</dt>
                <dd className={styles.label}>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <article className={styles.card}>
          <div className={styles.photo}>
            <img src={imageUrl('events/handshake.jpg')} alt="" />
            <span className={styles.next}>NEXT UP</span>
            <DateBadge date={event.date} size="large" className={styles.badge} />
          </div>
          <div className={styles.body}>
            <h2 className={styles.cardTitle}>{event.title}</h2>
            <p className={styles.meta}>{weekday} · {event.time} – {event.endTime}&nbsp; · &nbsp;{event.level}</p>
            <p className={styles.description}>{event.description}</p>
            <SpotsBar share={takenShare(event)} size="large" />
            <div className={styles.footer}>
              <span className={styles.spots}>{spotsText(event, true)}</span>
              <button type="button" className={`${styles.register} ${registered ? styles.done : ''}`} disabled={soldOut && !registered}
                onClick={() => navigate(`/events/${event.id}/register`)}>
                {registered ? 'Registered ✓' : soldOut ? 'Sold out' : 'Register'}
              </button>
            </div>
          </div>
        </article>
      </div>
      <img className={styles.wave} src={imageUrl('events/wave-cream.svg')} alt="" />
    </section>
  )
}
