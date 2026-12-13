// "Our menu / Best sellers!": the favourite cups for the chosen filter chip, on cream cards
import { BEST_SELLERS_BY_FILTER } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import AddCircle from './AddCircle.jsx'
import styles from './BestSellers.module.css'

export default function BestSellers({ filter = 'All' }) {
  const drinks = BEST_SELLERS_BY_FILTER[filter] || BEST_SELLERS_BY_FILTER.All
  return (
    <div className={styles.bestSellers}>
      <h2 className={styles.title}>Our menu</h2>
      <p className={styles.subtitle}>BEST SELLERS!</p>
      <div key={filter} className={styles.cards}>
        {drinks.map((drink) => (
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
