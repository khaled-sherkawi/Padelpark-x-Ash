// Drinks cart (Ash Lounge menu) and the site-wide snackbar.
import { fmtPrice } from '../lib/orders.js'
import { createContext, useContext, useState, useCallback, useRef } from 'react'
import DrinksCheckout from './DrinksCheckout.jsx'
import { writeJSON, readJSON } from '../lib/storage.js'

const CartCtx = createContext(null)
const KEY = 'pp-cart'


const load = () => readJSON(KEY, []).filter((i) => typeof i.price === 'number')

export function CartProvider({ children }) {
  const [items, setItemsState] = useState(load)
  const [checkout, setCheckout] = useState(false)
  const [msg, setMsg] = useState('')
  const timer = useRef()

  const toast = useCallback((m) => {
    setMsg(m)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMsg(''), 2600)
  }, [])

  const setItems = useCallback((fn) => setItemsState((prev) => {
    const next = fn(prev).filter((i) => i.qty > 0)
    writeJSON(KEY, next)
    return next
  }), [])

  const add = useCallback((name, price) => {
    setItems((prev) => (prev.some((i) => i.name === name) ? prev.map((i) => (i.name === name ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { name, price, qty: 1 }]))
    toast(`${name} (${fmtPrice(price)}) added. Tap “My order” on the menu to check out`)
  }, [setItems, toast])
  const setQty = useCallback((name, qty) => setItems((prev) => prev.map((i) => (i.name === name ? { ...i, qty } : i))), [setItems])
  const clear = useCallback(() => setItems(() => []), [setItems])

  const count = items.reduce((s, i) => s + i.qty, 0)
  const value = { items, add, setQty, clear, toast, count, openCheckout: () => setCheckout(true) }

  return (
    <CartCtx.Provider value={value}>
      {children}
      <DrinksCheckout open={checkout} onClose={() => setCheckout(false)} />
      <div className={'pp-toast' + (msg ? ' show' : '')} role="status" aria-live="polite">{msg}</div>
    </CartCtx.Provider>
  )
}

export const useCart = () => useContext(CartCtx)
