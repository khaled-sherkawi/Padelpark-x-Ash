// Step 3: "Checkout / Choose your payment method"
import { imageUrl } from '../../utils/images.js'
import styles from './PaymentChoice.module.css'

export default function PaymentChoice({ onVisa, onDoor }) {
  return (
    <div id="checkout" className={styles.checkout}>
      <h2 className={styles.title}>Checkout</h2>
      <p className={styles.subtitle}>Choose your payment method</p>
      <div className={styles.stage}>
        <span className={styles.band} aria-hidden="true" />
        <div className={styles.options}>
          <button type="button" className={`${styles.option} ${styles.visa}`} onClick={onVisa}>Pay via Visa</button>
          <button type="button" className={`${styles.option} ${styles.door}`} onClick={onDoor}>At the Door</button>
          <img className={styles.racket} src={imageUrl('booking/racket-and-iced-coffee.png')} alt="" />
          <img className={styles.heart} src={imageUrl('booking/dotted-heart.png')} alt="" />
        </div>
      </div>
    </div>
  )
}
