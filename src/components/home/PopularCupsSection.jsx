// "Ash Lounge, the perfect cup": best-selling cups turn around the ring. The cup on the right is the
// featured one; tap another cup to bring it forward, and add the featured cup to your order.
import { useState } from 'react'
import { POPULAR_CUPS } from '../../data/popularCups.js'
import { useCart } from '../../hooks/useCart.js'
import { imageUrl } from '../../utils/images.js'
import Button from '../ui/Button.jsx'
import styles from './PopularCupsSection.module.css'

// where each cup sits on the ring: featured (right), below, above
const POSITIONS = [styles.featured, styles.below, styles.above]

export default function PopularCupsSection() {
  const { addItem } = useCart()
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const featured = POPULAR_CUPS[featuredIndex]
  const positionOf = (index) => POSITIONS[(index - featuredIndex + POPULAR_CUPS.length) % POPULAR_CUPS.length]

  return (
    <section id="popular-cups" className={styles.section}>
      <div className={styles.stage}>
        <h2 className={styles.title}>
          Ash Lounge
          <img className={styles.script} src={imageUrl('home/script-perfect-cup.png')} alt="The Perfect Cup" />
        </h2>

        {/* the background words, model, ring, cups and the cup card: one picture that scales as a whole on smaller screens */}
        <div className={styles.art}>
          <div className={styles.backgroundWords} aria-hidden="true">
            <span>ASH LOUNGE</span>
            <span>ASH LOUNGE</span>
          </div>
          <div className={styles.ring} aria-hidden="true" />
          <img className={styles.model} src={imageUrl('home/cups-model.png')} alt="" />
          {POPULAR_CUPS.map((cup, index) => (
            <button key={cup.id} type="button" className={`${styles.cup} ${positionOf(index)}`}
              aria-label={`Show ${cup.name}`} onClick={() => setFeaturedIndex(index)}>
              <img src={imageUrl(cup.image)} alt={cup.name} />
            </button>
          ))}
          <img className={styles.racket} src={imageUrl('home/racket-and-drink.png')} alt="" />
          <div className={styles.card}>
            <p key={featured.id} className={styles.cupName}>{featured.shortName}</p>
            <div className={styles.cardFooter}>
              <span key={featured.id} className={styles.cupPrice}>{featured.price}$</span>
              <button type="button" className={styles.addButton} aria-label={`Add ${featured.name} to your order`}
                onClick={() => addItem(featured.name, featured.price)}>+</button>
            </div>
          </div>
        </div>

        <Button to="/menu" size="small" className={styles.menuButton}>View Menu</Button>
      </div>
    </section>
  )
}
