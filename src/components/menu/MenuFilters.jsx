// Favourites heart, filter chips (each one swaps the best sellers, Shisha jumps to the Shisha lounge) and the "My order" button
import { MENU_FILTERS } from '../../data/menu.js'
import { useFavourites } from '../../hooks/useFavourites.js'
import OrderButton from './OrderButton.jsx'
import styles from './MenuFilters.module.css'

export default function MenuFilters({ active, onPick }) {
  const { items, openFavourites } = useFavourites()
  function jumpTo(filter) {
    if (filter.label === 'Shisha') {
      document.getElementById(filter.target)?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    onPick(filter.label)
  }
  return (
    <div className={styles.filters}>
      <div className={styles.chips} role="toolbar" aria-label="Menu sections">
        <button type="button" className={styles.favourites} onClick={openFavourites} aria-label={`Your favourites, ${items.length} saved`}>
          <svg viewBox="0 0 22 19" aria-hidden="true"><path d="M11 4C8.8-.3 1-.3 1 6.2 1 12.6 11 18 11 18s10-5.4 10-11.8C21-.3 13.2-.3 11 4Z" /></svg>
        </button>
        {MENU_FILTERS.map((filter) => (
          <button key={filter.label} type="button" aria-pressed={active === filter.label} onClick={() => jumpTo(filter)}
            className={`${styles.chip} ${active === filter.label ? styles.active : ''}`}
            style={{ '--x': `${filter.x}px`, '--width': `${filter.width}px`, '--text-x': `${filter.textX}px` }}>
            {filter.label}
          </button>
        ))}
      </div>
      <OrderButton />
    </div>
  )
}
