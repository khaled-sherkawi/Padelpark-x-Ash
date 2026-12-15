// "Your Favourites" (Figma "Overlay – Your Favourites"): every hearted drink with its price,
// a lime heart to unfavourite it and "+ Add" to put it in the order
import { useCart } from '../../hooks/useCart.js'
import { useFavourites } from '../../hooks/useFavourites.js'
import { imageUrl } from '../../utils/images.js'
import { formatPrice } from '../../utils/money.js'
import FavouriteButton from '../ui/FavouriteButton.jsx'
import Modal from '../ui/Modal.jsx'
import styles from './FavouritesDialog.module.css'

export default function FavouritesDialog({ open, onClose }) {
  const { items } = useFavourites()
  const { addItem } = useCart()

  return (
    <Modal open={open} label="Your favourites" onClose={onClose}>
      <div className={styles.card}>
        <h2 className={styles.title}>Your favourites</h2>
        <p className={styles.intro}>{items.length ? 'Drinks you hearted. Add them to your order in one tap.' : 'No favourites yet. Tap the heart next to any drink to save it here.'}</p>
        <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>×</button>

        {items.length > 0 && (
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.name} className={styles.row}>
                <span className={styles.thumb}>{item.image && <img src={imageUrl(item.image)} alt="" />}</span>
                <span className={styles.text}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.price}>{formatPrice(item.price)}</span>
                </span>
                <FavouriteButton name={item.name} price={item.price} image={item.image} className={styles.heart} />
                <button type="button" className={styles.add} onClick={() => addItem(item.name, item.price)}>+ Add</button>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.actions}>
          <button type="button" className={styles.keep} onClick={onClose}>Keep browsing</button>
        </div>
      </div>
    </Modal>
  )
}
