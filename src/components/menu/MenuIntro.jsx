// The dark green part under the hero: filters, "Our menu" and the best sellers, ending in a wave
import { useState } from 'react'
import { imageUrl } from '../../utils/images.js'
import BestSellers from './BestSellers.jsx'
import MenuFilters from './MenuFilters.jsx'
import styles from './MenuIntro.module.css'

export default function MenuIntro() {
  const [filter, setFilter] = useState('All')
  return (
    <section id="menu-all" className={styles.intro}>
      <div className={styles.content}>
        <MenuFilters active={filter} onPick={setFilter} />
        <BestSellers filter={filter} />
      </div>
      <img className={styles.wave} src={imageUrl('menu/wave-green-to-cream.svg')} alt="" />
    </section>
  )
}
