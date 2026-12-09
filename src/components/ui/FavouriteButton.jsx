// Heart outline that turns lime when the drink is a favourite
import { useState } from 'react'
import { useToast } from '../../hooks/useToast.js'
import styles from './FavouriteButton.module.css'

export default function FavouriteButton({ name, className = '' }) {
  const [isFavourite, setFavourite] = useState(false)
  const showToast = useToast()
  function toggle() {
    setFavourite(!isFavourite)
    showToast(isFavourite ? 'Removed from favourites' : 'Added to favourites')
  }
  return (
    <button type="button" aria-label={`Favourite ${name}`} aria-pressed={isFavourite} onClick={toggle}
      className={`${styles.heart} ${isFavourite ? styles.on : ''} ${className}`}>
      <svg viewBox="0 0 22 19" aria-hidden="true">
        <path d="M11 4C8.8-.3 1-.3 1 6.2 1 12.6 11 18 11 18s10-5.4 10-11.8C21-.3 13.2-.3 11 4Z" />
      </svg>
    </button>
  )
}
