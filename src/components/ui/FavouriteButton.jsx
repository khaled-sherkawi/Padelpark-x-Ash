// Heart outline that turns lime when the drink is a favourite (saved, and listed in "Your Favourites")
import { useFavourites } from '../../hooks/useFavourites.js'
import styles from './FavouriteButton.module.css'

export default function FavouriteButton({ name, price, image, className = '' }) {
  const { isFavourite, toggle } = useFavourites()
  const on = isFavourite(name)
  return (
    <button type="button" aria-label={`${on ? 'Remove' : 'Add'} ${name} ${on ? 'from' : 'to'} favourites`} aria-pressed={on}
      onClick={() => toggle({ name, price, image })}
      className={`${styles.heart} ${on ? styles.on : ''} ${className}`}>
      <svg viewBox="0 0 22 19" aria-hidden="true">
        <path d="M11 4C8.8-.3 1-.3 1 6.2 1 12.6 11 18 11 18s10-5.4 10-11.8C21-.3 13.2-.3 11 4Z" />
      </svg>
    </button>
  )
}
