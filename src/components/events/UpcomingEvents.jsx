// "Upcoming events / Don't miss out!": the month switcher (December, January), the event cards and "Load More Events"
import { useState } from 'react'
import { EVENT_MONTHS, eventById } from '../../data/events.js'
import { imageUrl } from '../../utils/images.js'
import EventCard from './EventCard.jsx'
import { MonthArrow } from './EventBits.jsx'
import styles from './UpcomingEvents.module.css'

export default function UpcomingEvents({ onViewMore }) {
  const [monthIndex, setMonthIndex] = useState(0)
  const [showMore, setShowMore] = useState(false)
  const month = EVENT_MONTHS[monthIndex]
  const cards = [...month.cards, ...(showMore ? month.more : [])].map(eventById)
  const canLoadMore = !showMore && month.more.length > 0

  const goTo = (index) => {
    if (index < 0 || index >= EVENT_MONTHS.length) return
    setMonthIndex(index)
    setShowMore(false)
  }

  return (
    <section id="upcoming" className={styles.section}>
      <div className={styles.content}>
        <header key={`title-${month.key}`} className={`${styles.header} ${month.subtitle ? styles.withSubtitle : ''}`}>
          <h2 className={styles.title}>{month.title}</h2>
          <img className={`${styles.script} ${styles[`script_${month.key}`]}`} src={imageUrl(month.script)} alt={month.scriptAlt} />
          {month.subtitle && <p className={styles.subtitle}>{month.subtitle}</p>}
        </header>

        <div className={styles.switcher} role="group" aria-label="Choose the month">
          <button type="button" className={styles.arrow} aria-label="Previous month" disabled={monthIndex === 0} onClick={() => goTo(monthIndex - 1)}>
            <MonthArrow direction="left" />
          </button>
          <span className={styles.month} aria-live="polite">{month.label}</span>
          <button type="button" className={styles.arrow} aria-label="Next month" disabled={monthIndex === EVENT_MONTHS.length - 1} onClick={() => goTo(monthIndex + 1)}>
            <MonthArrow direction="right" />
          </button>
        </div>

        <div key={`cards-${month.key}`} className={styles.grid}>
          {cards.map((event, index) => (
            <EventCard key={event.id} event={event} onViewMore={onViewMore}
              style={{ animationDelay: `${(index >= month.cards.length ? index - month.cards.length : index) * 70}ms` }} />
          ))}
        </div>

        {canLoadMore && (
          <button type="button" className={styles.loadMore} onClick={() => setShowMore(true)}>Load More Events</button>
        )}
      </div>
    </section>
  )
}
