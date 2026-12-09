// "Our way of loving you back": the stamp card promise and the member's loyalty card
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import LoyaltyCard from './LoyaltyCard.jsx'
import styles from './LoyaltySection.module.css'

export default function LoyaltySection() {
  return (
    <section id="loyalty" className={styles.section} style={{ backgroundImage: `url(${imageUrl('home/loyalty-kids.png')})` }}>
      <div className={styles.content}>
        <div className={styles.text}>
          <h2 className={styles.title}>
            Our way of
            <img className={styles.script} src={imageUrl('home/script-loving-you-back.png')} alt="Loving you back" />
          </h2>
          <p className={styles.tagline}>Sip. Stamp. Repeat</p>
          <p className={styles.promise}>Collect 8 stamps &amp; enjoy <br />your next sip for <strong>FREE!</strong></p>
          <Button to="/profile" size="small" className={styles.button}>View Points</Button>
        </div>
        <LoyaltyCard className={styles.card} />
      </div>
    </section>
  )
}
