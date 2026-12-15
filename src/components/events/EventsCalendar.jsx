// "Events calendar / Plan your month": the month grid (today circled, past days faded, events as coloured chips),
// the "This month" list with its legend, and "Sync to my Calendar" (downloads the month's events as one calendar file)
import { EVENT_MONTHS, LEGEND, eventColours } from '../../data/events.js'
import { useToast } from '../../hooks/useToast.js'
import { dateParts, eventsInMonth, isoDate } from '../../services/eventService.js'
import { downloadCalendar } from '../../utils/calendarFile.js'
import { imageUrl } from '../../utils/images.js'
import styles from './EventsCalendar.module.css'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// the month to show: this month if it has events, otherwise the first month with events
function calendarMonth(today) {
  const key = isoDate(today).slice(0, 7)
  return EVENT_MONTHS.some((month) => month.key === key) ? key : EVENT_MONTHS[0].key
}

function monthCells(monthKey) {
  const [year, month] = monthKey.split('-').map(Number)
  const first = new Date(year, month - 1, 1)
  const days = new Date(year, month, 0).getDate()
  const offset = (first.getDay() + 6) % 7 // Monday first
  const total = Math.ceil((offset + days) / 7) * 7
  return Array.from({ length: total }, (_, index) => {
    const day = index - offset + 1
    return day >= 1 && day <= days ? `${monthKey}-${String(day).padStart(2, '0')}` : null
  })
}

export default function EventsCalendar({ onOpenEvent }) {
  const showToast = useToast()
  const today = new Date()
  const todayIso = isoDate(today)
  const monthKey = calendarMonth(today)
  const events = eventsInMonth(monthKey)
  const byDate = Object.fromEntries(events.map((event) => [event.date, event]))
  const label = EVENT_MONTHS.find((month) => month.key === monthKey).label

  function sync() {
    downloadCalendar(events, `padel-park-ash-${label.toLowerCase().replace(' ', '-')}.ics`)
    showToast(`Calendar file downloaded: open it to add ${events.length} ${label.split(' ')[0]} events to your calendar`)
  }

  return (
    <section className={styles.section} aria-labelledby="events-calendar-title">
      <div className={styles.content}>
        <h2 id="events-calendar-title" className={styles.title}>Events calendar</h2>
        <img className={styles.script} src={imageUrl('events/script-plan-your-month.png')} alt="Plan your month" />

        <div className={styles.calendar} role="grid" aria-label={label}>
          <div className={styles.weekdays} role="row">
            {WEEKDAYS.map((day) => <span key={day} role="columnheader" className={styles.weekday}>{day}</span>)}
          </div>
          <div className={styles.days}>
            {monthCells(monthKey).map((iso, index) => {
              if (!iso) return <span key={`empty-${index}`} className={styles.empty} />
              const event = byDate[iso]
              const colours = event && eventColours(event)
              const isToday = iso === todayIso
              const past = iso < todayIso
              const day = String(Number(iso.slice(8))).padStart(2, '0')
              const content = (
                <>
                  {isToday && <span className={styles.ring} aria-hidden="true" />}
                  <span className={`${styles.date} ${past ? styles.past : ''}`}>{day}</span>
                  {isToday && <span className={styles.today}>TODAY</span>}
                  {event && <span className={styles.dot} style={{ background: colours.dot }} />}
                  {event && <span className={styles.chip} style={{ background: colours.chip, color: colours.chipText }}>{event.chipLabel}</span>}
                </>
              )
              return event ? (
                <button key={iso} type="button" role="gridcell" className={`${styles.day} ${styles.hasEvent}`}
                  style={{ '--tint': `${colours.chip}29` }} aria-label={`${dateParts(iso).dayNumber} ${label}: ${event.title}`} onClick={() => onOpenEvent(event)}>
                  {content}
                </button>
              ) : (
                <span key={iso} role="gridcell" className={styles.day}>{content}</span>
              )
            })}
          </div>
        </div>

        <aside className={styles.panel} aria-label="This month">
          <h3 className={styles.panelTitle}>This month</h3>
          <ul className={styles.list}>
            {events.map((event) => {
              const { day, weekdayShort } = dateParts(event.date)
              return (
                <li key={event.id}>
                  <button type="button" className={styles.item} onClick={() => onOpenEvent(event)}>
                    <span className={styles.itemDate}>
                      <span className={styles.itemDay} style={{ color: eventColours(event).number }}>{day}</span>
                      <span className={styles.itemWeekday}>{weekdayShort.toUpperCase()}</span>
                    </span>
                    <span className={styles.itemText}>
                      <span className={styles.itemTitle}>{event.listTitle || event.title}</span>
                      <span className={styles.itemMeta}>{event.time} · {eventColours(event).label}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <ul className={styles.legend}>
            {LEGEND.map((key) => (
              <li key={key.label} className={styles.key}><span className={styles.keyDot} style={{ background: key.color }} />{key.label}</li>
            ))}
          </ul>
          <button type="button" className={styles.sync} onClick={sync}>Sync to my Calendar</button>
        </aside>
      </div>
    </section>
  )
}
