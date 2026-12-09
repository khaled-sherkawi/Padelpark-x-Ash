// "Meet us here!": the map (opens Google Maps), how to reach us, and opening hours
import { CONTACT } from '../../data/navigation.js'
import { imageUrl } from '../../utils/images.js'
import styles from './ContactSection.module.css'

const HOURS = [
  { place: 'Courts', days: 'Daily', time: '08:00 – 00:00' },
  { place: 'Ash Cafe', days: 'Daily', time: '07:00 – 01:00' },
]

function IconBubble({ icon }) {
  return <span className={styles.bubble}><img src={imageUrl(icon)} alt="" /></span>
}

export default function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>Meet Us Here!</h2>
        <div className={styles.grid}>
          <a href={CONTACT.maps} target="_blank" rel="noreferrer" className={styles.map} aria-label="Open our location in Google Maps">
            <img src={imageUrl('home/location-map.png')} alt="Map to Padel Park x Ash Lounge" draggable={false} />
            <span className={styles.mapVeil}><span className={styles.mapButton}>Open in Google Maps</span></span>
          </a>

          <div className={`${styles.card} ${styles.reach}`}>
            <h3 className={styles.cardTitle}>Connect with Us!</h3>
            <div className={styles.reachRow}>
              <IconBubble icon="icons/phone-dark.png" />
              <a href={CONTACT.phoneLink}>{CONTACT.phone}</a>
            </div>
            <div className={styles.reachRow}>
              <img className={styles.ring} src={imageUrl('icons/instagram-ring-white.svg')} alt="" />
              <span className={styles.instagram}>
                <a href="https://instagram.com/padelpark_lb" target="_blank" rel="noreferrer">padelpark_lb</a>
                <span aria-hidden="true">|</span>
                <a href="https://instagram.com/ashlounge.lb" target="_blank" rel="noreferrer">ashlounge.lb</a>
              </span>
            </div>
            <div className={styles.reachRow}>
              <IconBubble icon="icons/email-dark.png" />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
          </div>

          <div className={`${styles.card} ${styles.hours}`}>
            <h3 className={styles.cardTitle}>Opening hours</h3>
            {HOURS.map((item) => (
              <div key={item.place} className={styles.hoursItem}>
                <p className={styles.place}>{item.place}<span>{item.days}</span></p>
                <p className={styles.time}>{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
