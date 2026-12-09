// Round "+" button that adds one drink to the order (best sellers, smoothies, refreshers, shisha)
import { useCart } from '../../hooks/useCart.js'
import styles from './AddCircle.module.css'

export default function AddCircle({ name, price, variant = 'lime', className = '' }) {
  const { addItem } = useCart()
  return (
    <button type="button" aria-label={`Add ${name}`} onClick={() => addItem(name, price)} className={`${styles.add} ${styles[variant]} ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
    </button>
  )
}
