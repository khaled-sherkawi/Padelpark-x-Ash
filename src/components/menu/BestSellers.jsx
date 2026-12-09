// "Our menu / Best sellers!": four favourite cups on cream cards
import { BEST_SELLERS } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import AddCircle from './AddCircle.jsx'
import styles from './BestSellers.module.css'

export default function BestSellers() {
  return (
    <div className={styles.bestSellers}>
      <h2 className={styles.title}>Our menu</h2>
      <p className={styles.subtitle}>BEST SELLERS!</p>
      <div className={styles.cards}>
        {BEST_SELLERS.map((drink) => (
          <article key={drink.name} className={styles.card}>
            <img className={styles.cup} src={imageUrl(drink.image)} alt={drink.name}
              style={{ left: drink.cup.x, top: drink.cup.y, width: drink.cup.width, height: drink.cup.height }} />
            <AddCircle name={drink.name} price={drink.price} className={styles.add} />
            <h3 className={styles.name} style={{ left: drink.nameX }}>{drink.name}</h3>
            <div className={styles.footer}>
              <span>{drink.caffeine}</span>
              <strong>{drink.price}$</strong>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
