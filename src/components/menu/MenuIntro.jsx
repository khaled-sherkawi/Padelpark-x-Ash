// The dark green part under the hero: filters, "Our menu" and the best sellers, ending in a wave
import { imageUrl } from '../../utils/images.js'
import BestSellers from './BestSellers.jsx'
import MenuFilters from './MenuFilters.jsx'
import styles from './MenuIntro.module.css'

export default function MenuIntro() {
  return (
    <section id="menu-all" className={styles.intro}>
      <div className={styles.content}>
        <MenuFilters />
        <BestSellers />
      </div>
      <img className={styles.wave} src={imageUrl('menu/wave-green-to-cream.svg')} alt="" />
    </section>
  )
}
