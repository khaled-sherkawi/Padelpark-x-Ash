// Drinks cart (Ash Lounge menu) and the site-wide snackbar.
// Prices are numbers: under 1000 means dollars (homepage cups), 1000 and up means Lebanese pounds (menu).
import { createContext, useContext, useState, useCallback, useRef } from 'react'
import DrinksCheckout from './DrinksCheckout.jsx'

const CartCtx = createContext(null)
const KEY = 'pp-cart'

export const fmtPrice = (p) => (p >= 1000 ? `${p.toLocaleString('en-US')} LBP` : `$${p}`)

// "$10", "800,000 LBP" or "$10 + 800,000 LBP"
export function cartTotal(items) {
  const usd = items.filter((i) => i.price < 1000).reduce((s, i) => s + i.price * i.qty, 0)
  const lbp = items.filter((i) => i.price >= 1000).reduce((s, i) => s + i.price * i.qty, 0)
  return [usd && fmtPrice(usd), lbp && fmtPrice(lbp)].filter(Boolean).join(' + ') || '$0'
}

const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]').filter((i) => typeof i.price === 'number') } catch { return [] } }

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
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* storage unavailable */ }
    return next
  }), [])

  const add = useCallback((name, price) => {
    setItems((prev) => (prev.some((i) => i.name === name) ? prev.map((i) => (i.name === name ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { name, price, qty: 1 }]))
    toast(`${name} (${fmtPrice(price)}) added. Tap the cup in the menu bar to check out`)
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
