// "Ready to join the family?" lime band above the footer
import Button from '../ui/Button.jsx'
import { scrollToPlans } from './scrollToPlans.js'
import styles from './JoinBanner.module.css'

export default function JoinBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
        <h2 className={styles.title}>Ready To join the family?</h2>
        <Button variant="green" className={styles.button} onClick={scrollToPlans}>Become a Member</Button>
      </div>
    </section>
  )
}
