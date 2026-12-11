// Refreshers: three cream cards, each cup bursting out of its fruit.
// Desktop shows all three; tablet and phone show one card with arrows to move between them.
import { useState } from 'react'
import { REFRESHERS } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import { SlideArrowIcon } from '../ui/Icons.jsx'
import AddCircle from './AddCircle.jsx'
import styles from './RefreshersSection.module.css'

export default function RefreshersSection() {
  const [current, setCurrent] = useState(0)
  const count = REFRESHERS.length
  const go = (step) => setCurrent((index) => (index + step + count) % count)

  return (
    <section id="menu-refreshers" className={styles.section} aria-label="Refreshers">
      <div className={styles.cards} style={{ '--current': current }}>
        {REFRESHERS.map((drink, index) => (
          <article key={drink.name} className={`${styles.card} ${index === current ? styles.current : ''}`}>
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
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} aria-label="Previous refresher" onClick={() => go(-1)}>
          <SlideArrowIcon direction="left" />
        </button>
        <span className={styles.counter}>{current + 1} / {count}</span>
        <button type="button" className={styles.arrow} aria-label="Next refresher" onClick={() => go(1)}>
          <SlideArrowIcon />
        </button>
      </div>
      {/* as in the Figma prototype: Order Now takes the visitor back up to "Our menu" */}
      <Button size="small" className={styles.orderNow}
        onClick={() => document.getElementById('menu-all')?.scrollIntoView({ behavior: 'smooth' })}>Order Now</Button>
    </section>
  )
}
