// Filter chips that jump to each part of the menu, and the "My order" button
import { useState } from 'react'
import { MENU_FILTERS } from '../../data/menu.js'
import OrderButton from './OrderButton.jsx'
import styles from './MenuFilters.module.css'

export default function MenuFilters() {
  const [active, setActive] = useState('All')
  function jumpTo(filter) {
    setActive(filter.label)
    document.getElementById(filter.target)?.scrollIntoView({ behavior: 'smooth' })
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
