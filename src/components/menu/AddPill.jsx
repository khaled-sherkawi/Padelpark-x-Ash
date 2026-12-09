// Dark green "+ Add" pill used by the drink rows and cards
import { useCart } from '../../hooks/useCart.js'
import styles from './AddPill.module.css'

export default function AddPill({ name, price, size = 'regular', className = '' }) {
  const { addItem } = useCart()
  return (
    <button type="button" aria-label={`Add ${name}`} onClick={() => addItem(name, price)} className={`${styles.pill} ${styles[size]} ${className}`}>
      + Add
    </button>
  )
}
