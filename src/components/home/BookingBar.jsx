// Quick actions in the hero: four tabs, each switching the panel under them (as in the Figma prototype).
// Book a court: date, time and players, then Book Now opens Court Booking with the choices filled in.
// Join event: pick an event date, then View More scrolls to the events. Community and Membership link to their pages.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { COURTS, PLAYER_COUNTS, playersLabel } from '../../data/courts.js'
import { freeTimesOnAnyCourt } from '../../services/courtService.js'
import { UPCOMING_EVENTS } from '../../data/events.js'
import { PLANS } from '../../data/plans.js'
import { upcomingDays } from '../../utils/dates.js'
import { imageUrl } from '../../utils/images.js'
import Dropdown from '../ui/Dropdown.jsx'
import { ChevronIcon } from '../ui/Icons.jsx'
import styles from './BookingBar.module.css'

const TABS = [
  { id: 'court', label: 'BOOK A COURT' },
  { id: 'event', label: 'JOIN EVENT' },
  { id: 'community', label: 'COMMUNITY' },
  { id: 'membership', label: 'MEMBERSHIP' },
]


function PickerField({ icon, label, value, options, onChange }) {
  return (
    <Dropdown label={label} value={value} options={options} onChange={onChange} listWidth={230} className={styles.picker}
      renderTrigger={({ selected }) => (
        <span className={styles.field}>
          <img className={styles.fieldIcon} src={imageUrl(icon)} alt="" />
          <span className={styles.fieldText}>
            <span className={styles.fieldLabel}>{label}</span>
            <span className={styles.fieldValue}>{selected?.short ?? selected?.label}</span>
          </span>
          <ChevronIcon className={styles.fieldChevron} width={9.2} height={4.6} strokeWidth={1.4} />
        </span>
      )} />
  )
}

const scrollToEvents = () => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })

export default function BookingBar() {
  // only days and start times that still have a free court are offered
  const courtIds = Object.keys(COURTS)
  const days = useMemo(() => upcomingDays().filter((day) => freeTimesOnAnyCourt(courtIds, day.iso).length), []) // eslint-disable-line react-hooks/exhaustive-deps
  const [activeTab, setActiveTab] = useState('court')
  const [date, setDate] = useState(days[0].iso)
  const freeTimes = freeTimesOnAnyCourt(courtIds, date)
  const [preferredTime, setTime] = useState('6:00 PM')
  const time = freeTimes.includes(preferredTime) ? preferredTime : freeTimes[0]
  const [players, setPlayers] = useState(4)
  const [eventId, setEventId] = useState(UPCOMING_EVENTS[0].id)
  const bookingLink = `/court-booking?date=${date}&time=${encodeURIComponent(time)}&players=${players}`
  const chosenEvent = UPCOMING_EVENTS.find((event) => event.id === eventId)

  return (
    <div className={styles.bookingBar}>
      <div className={styles.tabs} role="tablist" aria-label="Quick actions">
        {TABS.map((tab) => (
          <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} onClick={() => setActiveTab(tab.id)}
            className={`${styles.tab} ${activeTab === tab.id ? styles.currentTab : ''}`}>{tab.label}</button>
        ))}
      </div>

      {activeTab === 'court' && (
        <div className={styles.panel} role="tabpanel">
          <PickerField icon="icons/calendar.png" label="DATE" value={date} onChange={setDate}
            options={days.map((day) => ({ value: day.iso, label: day.long, short: day.short }))} />
          <PickerField icon="icons/clock.png" label="TIME" value={time} onChange={setTime}
            options={freeTimes.map((t) => ({ value: t, label: t }))} />
          <PickerField icon="icons/players.png" label="PLAYERS" value={players} onChange={(v) => setPlayers(Number(v))}
            options={PLAYER_COUNTS.map((count) => ({ value: count, label: playersLabel(count) }))} />
          <Link to={bookingLink} className={styles.bookNow}>Book Now</Link>
        </div>
      )}

      {activeTab === 'event' && (
        <div className={`${styles.panel} ${styles.eventPanel}`} role="tabpanel">
          <PickerField icon="icons/calendar.png" label="DATE" value={eventId} onChange={setEventId}
            options={UPCOMING_EVENTS.map((event) => ({ value: event.id, label: `${event.day} ${event.month.replace('.', '')} · ${event.title}`, short: `${event.day} ${event.month.replace('.', '').toUpperCase()}` }))} />
          <p className={styles.info}><span className={styles.fieldLabel}>EVENT</span><strong>{chosenEvent.title}</strong></p>
          <button type="button" className={styles.bookNow} onClick={scrollToEvents}>View More</button>
        </div>
      )}

      {activeTab === 'community' && (
        <div className={`${styles.panel} ${styles.communityPanel}`} role="tabpanel">
          <p className={styles.info}><strong>Join a flourishing community of coffee lovers and padel enthusiasts.</strong></p>
          <Link to="/community" className={styles.bookNow}>View More</Link>
        </div>
      )}

      {activeTab === 'membership' && (
        <div className={`${styles.panel} ${styles.membershipPanel}`} role="tabpanel">
          {PLANS.map((plan) => (
            <p key={plan.name} className={styles.plan}><span>{plan.monthly}$/MONTH</span><strong>{plan.name}</strong></p>
          ))}
          <Link to="/membership" className={styles.bookNow}>Join Now</Link>
        </div>
      )}
    </div>
  )
}
