// "Smoothies": six cups rising out of green domes, with a name-and-price pill under each
import { SMOOTHIES } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import AddCircle from './AddCircle.jsx'
import styles from './SmoothiesSection.module.css'

export default function SmoothiesSection() {
  return (
    <section id="menu-smoothies" className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>smoothies</h2>
        <div className={styles.grid}>
          {SMOOTHIES.map((smoothie) => (
            <article key={smoothie.name} className={styles.smoothie}>
              <span className={styles.dome} />
              <img className={styles.cup} src={imageUrl(smoothie.image)} alt={`${smoothie.name} smoothie`} />
              <AddCircle name={`${smoothie.name} Smoothie`} price={smoothie.price} variant="green" className={styles.add} />
              <div className={styles.label}>
                <span>{smoothie.name}</span>
                <strong>{smoothie.price}$</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
