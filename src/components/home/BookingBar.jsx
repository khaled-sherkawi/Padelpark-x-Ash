// Booking bar in the hero: four tabs, then date, time and players pickers and "Book Now".
// Book Now opens Court Booking with the choices filled in.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PLAYER_COUNTS, START_TIMES, playersLabel } from '../../data/courts.js'
import { upcomingDays } from '../../utils/dates.js'
import { imageUrl } from '../../utils/images.js'
import Dropdown from '../ui/Dropdown.jsx'
import { ChevronIcon } from '../ui/Icons.jsx'
import styles from './BookingBar.module.css'

const TABS = [
  { label: 'BOOK A COURT', to: '/court-booking', current: true },
  { label: 'JOIN EVENT', to: '/events' },
  { label: 'COMMUNITY', to: '/community' },
  { label: 'MEMBERSHIP', to: '/membership' },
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

export default function BookingBar() {
  const days = useMemo(() => upcomingDays(), [])
  const [date, setDate] = useState(days[0].iso)
  const [time, setTime] = useState('6:00 PM')
  const [players, setPlayers] = useState(4)
  const bookingLink = `/court-booking?date=${date}&time=${encodeURIComponent(time)}&players=${players}`

  return (
    <div className={styles.bookingBar}>
      <nav className={styles.tabs} aria-label="Quick links">
        {TABS.map((tab) => (
          <Link key={tab.label} to={tab.to} className={`${styles.tab} ${tab.current ? styles.currentTab : ''}`}>{tab.label}</Link>
        ))}
      </nav>
      <div className={styles.panel}>
        <PickerField icon="icons/calendar.png" label="DATE" value={date} onChange={setDate}
          options={days.map((day) => ({ value: day.iso, label: day.long, short: day.short }))} />
        <PickerField icon="icons/clock.png" label="TIME" value={time} onChange={setTime}
          options={START_TIMES.map((t) => ({ value: t, label: t }))} />
        <PickerField icon="icons/players.png" label="PLAYERS" value={players} onChange={(v) => setPlayers(Number(v))}
          options={PLAYER_COUNTS.map((count) => ({ value: count, label: playersLabel(count) }))} />
        <Link to={bookingLink} className={styles.bookNow}>Book Now</Link>
      </div>
    </div>
  )
}
