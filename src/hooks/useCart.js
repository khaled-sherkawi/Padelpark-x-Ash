import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

// Drinks in the order and the actions to change it
export const useCart = () => useContext(CartContext)
