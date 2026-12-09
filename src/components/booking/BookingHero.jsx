// "Book your court today / Bring in the action" over the outdoor court photo
import { imageUrl } from '../../utils/images.js'
import styles from './BookingHero.module.css'

export default function BookingHero() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${imageUrl('booking/hero-court.png')})` }}>
      <div className={styles.content}>
        <h1 className={styles.title}>Book your court today</h1>
        <img className={styles.script} src={imageUrl('booking/script-bring-in-the-action.png')} alt="Bring in the action" />
      </div>
      <img className={styles.wave} src={imageUrl('booking/hero-wave.png')} alt="" />
    </section>
  )
}
