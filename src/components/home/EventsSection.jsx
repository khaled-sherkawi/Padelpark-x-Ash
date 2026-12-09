// "Events at our park": the jumping player over the title, and the list of upcoming events
import { Link } from 'react-router-dom'
import { UPCOMING_EVENTS } from '../../data/events.js'
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import { ExternalIcon } from '../ui/Icons.jsx'
import styles from './EventsSection.module.css'

export default function EventsSection() {
  return (
    <section id="events" className={styles.events}>
      <div className={styles.content}>
      <div className={styles.art}>
        <h2 className={styles.title}>Events at <br />our park</h2>
        <img className={styles.ball} src={imageUrl('home/events-ball.png')} alt="" />
        <img className={styles.player} src={imageUrl('home/events-player.png')} alt="" />
        <span className={styles.shadow} aria-hidden="true" />
      </div>

      <div className={styles.listColumn}>
        <ul className={styles.list}>
          {UPCOMING_EVENTS.map((event) => (
            <li key={event.id} className={styles.event}>
              <p className={styles.date}>
                <span className={styles.day}>{event.day}</span>
                <span className={styles.month}>{event.month}</span>
              </p>
              <div>
                <h3 className={styles.eventTitle}>{event.title}</h3>
                <Link to="/events" className={styles.eventLink}>View More | Register <ExternalIcon /></Link>
              </div>
            </li>
          ))}
        </ul>
        <Button to="/events" size="small" className={styles.allEvents}>View All Events</Button>
      </div>
      </div>
    </section>
  )
}
