// Drinks the visitor has added (menu and homepage cups), and the drinks checkout window
import { createContext, useCallback, useMemo, useState } from 'react'
import { readJSON, writeJSON } from '../services/storage.js'
import { formatPrice } from '../utils/money.js'
import { useToast } from '../hooks/useToast.js'
import DrinksCheckout from '../components/menu/DrinksCheckout.jsx'

export const CartContext = createContext(null)
const KEY = 'pp-cart'

const loadCart = () => readJSON(KEY, []).filter((item) => typeof item.price === 'number')

export function CartProvider({ children }) {
  const showToast = useToast()
  const [items, setItemsState] = useState(loadCart)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const setItems = useCallback((update) => setItemsState((current) => {
    const next = update(current).filter((item) => item.qty > 0)
    writeJSON(KEY, next)
    return next
  }), [])

  const value = useMemo(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.qty, 0),
    addItem(name, price) {
      setItems((current) => (current.some((item) => item.name === name)
        ? current.map((item) => (item.name === name ? { ...item, qty: item.qty + 1 } : item))
        : [...current, { name, price, qty: 1 }]))
      showToast(`Added successfully: ${name} (${formatPrice(price)}). Tap “My order” on the menu to check out`)
    },
    setQuantity: (name, qty) => setItems((current) => current.map((item) => (item.name === name ? { ...item, qty } : item))),
    clear: () => setItems(() => []),
    openCheckout: () => setCheckoutOpen(true),
  }), [items, setItems, showToast])

  return (
    <CartContext.Provider value={value}>
      {children}
      <DrinksCheckout open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </CartContext.Provider>
  )
}
