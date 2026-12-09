// Step 2: date, start time, duration and players for the chosen court, with the total
import { DURATIONS, PLAYER_COUNTS } from '../../data/courts.js'
import Button from '../ui/Button.jsx'
import Dropdown from '../ui/Dropdown.jsx'
import styles from './BookingDetails.module.css'

export default function BookingDetails({ booking }) {
  const { court, days, date, time, duration, players, freeTimes, total, step } = booking
  const isFullDay = duration === 'day'
  return (
    <div id="booking-details" className={styles.panel}>
      <h2 className={styles.title}>Your booking details</h2>
      <p className={styles.courtLine}>{court.name} · ${court.pricePerHour}/hour · ${court.pricePerDay}/day</p>

      <div className={styles.choices}>
        <div className={styles.date}>
          <span className={styles.label}>Date</span>
          <Dropdown label="Date" value={date} onChange={booking.setDate} options={days.map((day) => ({ value: day.iso, label: day.long }))} />
        </div>
        <div className={styles.time}>
          <span className={styles.label}>Start time</span>
          {freeTimes.length ? (
            <Dropdown label="Start time" value={isFullDay ? freeTimes[0] : time} onChange={booking.setTime}
              options={freeTimes.map((start) => ({ value: start, label: isFullDay ? 'Open to close' : start }))} />
          ) : <span className={styles.fullyBooked}>Fully booked</span>}
        </div>
        <div className={styles.duration}>
          <span className={styles.label}>Duration</span>
          <Dropdown label="Duration" value={duration} onChange={booking.setDuration} options={DURATIONS} />
        </div>
        <div>
          <span className={styles.label}>Players</span>
          <div className={styles.players} role="radiogroup" aria-label="Players">
            {PLAYER_COUNTS.map((count) => (
              <button key={count} type="button" role="radio" aria-checked={players === count} onClick={() => booking.setPlayers(count)}
                className={`${styles.player} ${players === count ? styles.playerOn : ''}`}>
                {count}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <p className={styles.total}>Total: ${total}</p>
        <Button onClick={booking.goToCheckout}>{step === 3 ? 'Choose a payment method below' : 'Continue to checkout'}</Button>
      </div>
    </div>
  )
}
