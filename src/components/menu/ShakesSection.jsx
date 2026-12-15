// "Shakes": one photo beside a simple price list
import { SHAKES } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import { formatPrice } from '../../utils/money.js'
import FavouriteButton from '../ui/FavouriteButton.jsx'
import AddPill from './AddPill.jsx'
import MenuSectionTitle from './MenuSectionTitle.jsx'
import styles from './ShakesSection.module.css'

export default function ShakesSection() {
  return (
    <section id="menu-shakes" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.side}>
          <MenuSectionTitle title="Shakes" subtitle="A little treat between games." />
          <img className={styles.photo} src={imageUrl('menu/shake-on-stone.png')} alt="Chocolate shake on a stone" />
        </div>
        <ul className={styles.list}>
          {SHAKES.map((shake) => (
            <li key={shake.name} className={styles.row}>
              <span className={styles.name}>{shake.name}</span>
              <FavouriteButton name={`${shake.name} Shake`} price={shake.price} image="menu/shake-on-stone.png" />
              <span className={styles.price}>{formatPrice(shake.price)}</span>
              <AddPill name={`${shake.name} Shake`} price={shake.price} size="small" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
