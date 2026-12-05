import { createContext, useContext, useState, useCallback, useRef } from 'react'

const CartCtx = createContext(null)

const fmt = (p) => {
  const n = Number(p)
  if (!p || Number.isNaN(n)) return ''
  return n >= 1000 ? `${n.toLocaleString('en-US')} LBP` : `${n}$`
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pp-cart') || '[]') } catch { return [] }
  })
  const [msg, setMsg] = useState('')
  const timer = useRef()

  const toast = useCallback((m) => {
    setMsg(m)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMsg(''), 2200)
  }, [])

  const add = useCallback((name, price) => {
    setItems((prev) => {
      const next = [...prev]
      const found = next.find((i) => i.name === name)
      if (found) found.qty += 1
      else next.push({ name, price, qty: 1 })
      try { localStorage.setItem('pp-cart', JSON.stringify(next)) } catch { /* storage unavailable */ }
      return next
    })
    toast(`${name} ${fmt(price) ? '(' + fmt(price) + ') ' : ''}added to your cart`)
  }, [toast])

  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <CartCtx.Provider value={{ items, add, toast, count }}>
      {children}
      <div className={'pp-toast' + (msg ? ' show' : '')} role="status" aria-live="polite">{msg}</div>
    </CartCtx.Provider>
  )
}

export const useCart = () => useContext(CartCtx)
