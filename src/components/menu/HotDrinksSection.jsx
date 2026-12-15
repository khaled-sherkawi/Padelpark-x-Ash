// "Hot beverages": a row of grey cards on the darker green band
import { HOT_DRINKS } from '../../data/menu.js'
import { imageUrl } from '../../utils/images.js'
import { formatPrice } from '../../utils/money.js'
import FavouriteButton from '../ui/FavouriteButton.jsx'
import AddPill from './AddPill.jsx'
import MenuSectionTitle from './MenuSectionTitle.jsx'
import styles from './HotDrinksSection.module.css'

export default function HotDrinksSection() {
  return (
    <section id="menu-hot" className={styles.section}>
      <div className={styles.content}>
        <MenuSectionTitle title="Hot Beverages" subtitle="Comfort in every cup." tone="lime" />
        <div className={styles.cards}>
          {HOT_DRINKS.map((drink) => (
            <article key={drink.id} className={styles.card} style={{
              '--x': `${drink.card.x}px`, '--width': `${drink.card.width}px`,
              '--photo-x': `${drink.photo.x}px`, '--photo-width': `${drink.photo.width}px`, '--heart-x': `${drink.heartX}px`,
            }}>
              <img src={imageUrl(drink.image)} alt={drink.name} />
              <p className={styles.text}>{drink.name}<span>{formatPrice(drink.price)}</span></p>
              <FavouriteButton name={drink.name} price={drink.price} image={drink.image} />
              <AddPill name={drink.name} price={drink.price} size="card" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
