// Lime band before the footer: "Got an idea for an event?" with "Host With Us"
import { HOST_LINK } from './EventsHero.jsx'
import styles from './HostCta.module.css'

export default function HostCta() {
  return (
    <section className={styles.band}>
      <div className={styles.content}>
        <div>
          <h2 className={styles.title}>Got an idea for an event?</h2>
          <p className={styles.copy}>Birthdays, team building, private tournaments. We host it, Ash caters it.</p>
        </div>
        <a className={styles.button} href={HOST_LINK}>Host With Us</a>
      </div>
    </section>
  )
}
