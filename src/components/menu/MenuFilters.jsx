// Filter chips (each one swaps the best sellers, Shisha jumps to the Shisha lounge) and the "My order" button
import { MENU_FILTERS } from '../../data/menu.js'
import OrderButton from './OrderButton.jsx'
import styles from './MenuFilters.module.css'

export default function MenuFilters({ active, onPick }) {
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
        {MENU_FILTERS.map((filter) => (
          <button key={filter.label} type="button" aria-pressed={active === filter.label} onClick={() => jumpTo(filter)}
            className={`${styles.chip} ${active === filter.label ? styles.active : ''}`}
            style={{ '--x': `${filter.x}px`, '--width': `${filter.width}px` }}>
            {filter.label}
          </button>
        ))}
      </div>
      <OrderButton />
    </div>
  )
}
