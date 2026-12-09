// Refreshers: three cream cards, each cup bursting out of its fruit
import { REFRESHERS } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import AddCircle from './AddCircle.jsx'
import styles from './RefreshersSection.module.css'

export default function RefreshersSection() {
  return (
    <section id="menu-refreshers" className={styles.section} aria-label="Refreshers">
      <div className={styles.cards}>
        {REFRESHERS.map((drink) => (
          <article key={drink.name} className={styles.card}>
            <span className={styles.picture} />
            {drink.art.map((layer) => (
              <img key={layer.image} className={styles.art} src={imageUrl(layer.image)} alt=""
                style={{ left: layer.x, top: layer.y, width: layer.width, height: layer.height }} />
            ))}
            <img className={styles.cup} src={imageUrl(drink.cup)} alt={drink.name} style={{ left: drink.cupX }} />
            <h3 className={styles.name} style={{ left: drink.nameX }}>{drink.name}</h3>
            <strong className={styles.price} style={{ left: drink.priceX }}>{drink.price}$</strong>
            <AddCircle name={drink.name} price={drink.price} variant="plain" className={styles.add} />
          </article>
        ))}
      </div>
    </section>
  )
}
