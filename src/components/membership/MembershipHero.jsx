// "Play . Connect . Belong / Welcome to the club"
import { scrollToPlans } from './scrollToPlans.js'
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import styles from './MembershipHero.module.css'

export default function MembershipHero() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${imageUrl('membership/hero-racket.png')})` }}>
      <div className={styles.content}>
        <h1 className={styles.title}>Play . Connect . Belong</h1>
        <img className={styles.script} src={imageUrl('membership/script-welcome-to-the-club.png')} alt="Welcome to the club" />
        <Button size="small" className={styles.explore} onClick={scrollToPlans}>Explore Membership</Button>
      </div>
      <img className={styles.wave} src={imageUrl('membership/wave-hero.png')} alt="" />
    </section>
  )
}
