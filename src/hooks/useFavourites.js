import { useContext } from 'react'
import { FavouritesContext } from '../context/FavouritesContext.jsx'

// Hearted drinks and the actions to change them
export const useFavourites = () => useContext(FavouritesContext)
