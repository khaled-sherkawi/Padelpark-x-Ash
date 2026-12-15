// "Iced latte": the Golden Ash bestseller photo beside a list of iced drinks
import { FEATURED_ICED, ICED_LATTES } from '../../data/menu.js'
import { useCart } from '../../hooks/useCart.js'
import { imageUrl } from '../../utils/images.js'
import { formatPrice } from '../../utils/money.js'
import FavouriteButton from '../ui/FavouriteButton.jsx'
import AddPill from './AddPill.jsx'
import MenuSectionTitle from './MenuSectionTitle.jsx'
import styles from './IcedLatteSection.module.css'

function FeaturedDrink({ drink }) {
  const { addItem } = useCart()
  return (
    <article className={styles.featured}>
      <img src={imageUrl(drink.image)} alt={drink.name} />
      <span className={styles.badge}>Bestseller</span>
      {/* the name, line and price are part of the design file but hidden on the photo; kept for screen readers */}
      <div className="visually-hidden">
        <h3>{drink.name}</h3>
        <p>{drink.description}</p>
        <strong>{formatPrice(drink.price)}</strong>
      </div>
      <button type="button" className={styles.addToCart} onClick={() => addItem(drink.name, drink.price)}>
        <span aria-hidden="true">+</span> Add to Cart
      </button>
    </article>
  )
}

function DrinkRow({ drink }) {
  return (
    <article className={styles.row}>
      <img src={imageUrl(drink.image)} alt="" />
      <p className={styles.rowText}>{drink.name}<span>{formatPrice(drink.price)}</span></p>
      <FavouriteButton name={drink.name} price={drink.price} image={drink.image} />
      <AddPill name={drink.name} price={drink.price} />
    </article>
  )
}

export default function IcedLatteSection() {
  return (
    <section id="menu-iced" className={styles.section}>
      <div className={styles.content}>
        <MenuSectionTitle title="Iced Latte" subtitle="Chilled coffee, bold flavours, perfect for any game day." />
        <div className={styles.layout}>
          <FeaturedDrink drink={FEATURED_ICED} />
          <div className={styles.rows}>
            {ICED_LATTES.map((drink) => <DrinkRow key={drink.name} drink={drink} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
