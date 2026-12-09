// "Choose your court": the two courts, then the details and payment steps open underneath
import { COURTS } from '../../data/courts.js'
import BookingDetails from './BookingDetails.jsx'
import CourtCard from './CourtCard.jsx'
import PaymentChoice from './PaymentChoice.jsx'
import styles from './CourtChoice.module.css'

export default function CourtChoice({ booking }) {
  return (
    <section id="courts" className={`${styles.section} ${booking.step === 3 ? styles.atCheckout : ''}`}>
      <div className={styles.content}>
        <header className={styles.header}>
          <h2 className={styles.title}>Choose your court</h2>
          <p className={styles.intro}>Pick the court that suits your needs best. Indoors or outdoors - we’ve got you covered.</p>
        </header>
        <div className={styles.cards}>
          {Object.values(COURTS).map((court) => (
            <CourtCard key={court.id} court={court} selected={booking.courtId === court.id} onSelect={() => booking.chooseCourt(court.id)} />
          ))}
        </div>
        {booking.court && <BookingDetails booking={booking} />}
        {booking.step === 3 && <PaymentChoice onVisa={booking.payByVisa} onDoor={booking.payAtDoor} />}
      </div>
    </section>
  )
}
