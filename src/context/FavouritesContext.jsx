// Drinks the visitor hearted on the menu (kept in this browser), and the "Your Favourites" window
import { createContext, useCallback, useMemo, useState } from 'react'
import FavouritesDialog from '../components/menu/FavouritesDialog.jsx'
import { useToast } from '../hooks/useToast.js'
import { readJSON, writeJSON } from '../services/storage.js'

export const FavouritesContext = createContext(null)
const KEY = 'pp-favourites'

export function FavouritesProvider({ children }) {
  const showToast = useToast()
  const [items, setItemsState] = useState(() => readJSON(KEY, []))
  const [open, setOpen] = useState(false)

  const setItems = useCallback((update) => setItemsState((current) => {
    const next = update(current)
    writeJSON(KEY, next)
    return next
  }), [])

  const value = useMemo(() => ({
    items,
    isFavourite: (name) => items.some((item) => item.name === name),
    // item = { name, price, image } (name is the same name the order uses)
    toggle(item) {
      const removing = items.some((saved) => saved.name === item.name)
      setItems((current) => (removing ? current.filter((saved) => saved.name !== item.name) : [...current, item]))
      showToast(removing ? `Removed from favourites: ${item.name}` : `Added to favourites: ${item.name}. Tap the heart beside the filters to see them`)
    },
    openFavourites: () => setOpen(true),
  }), [items, setItems, showToast])

  return (
    <FavouritesContext.Provider value={value}>
      {children}
      <FavouritesDialog open={open} onClose={() => setOpen(false)} />
    </FavouritesContext.Provider>
  )
}
