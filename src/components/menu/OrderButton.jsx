// "My order" pill beside the menu filters: opens the drinks checkout and shows how many drinks are in it
import { useCart } from '../../hooks/useCart.js'
import { CupIcon } from '../ui/Icons.jsx'
import styles from './OrderButton.module.css'

export default function OrderButton() {
  const { count, openCheckout } = useCart()
  return (
    <button type="button" className={styles.orderButton} onClick={openCheckout} aria-label={`My order, ${count} drink${count === 1 ? '' : 's'}`}>
      <CupIcon size={22} />
      <span>My order</span>
      <span className={styles.count}>{count}</span>
    </button>
  )
}
