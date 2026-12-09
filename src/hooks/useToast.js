import { useContext } from 'react'
import { ToastContext } from '../context/ToastContext.jsx'

// showToast('message') shows the bar at the bottom of the screen
export const useToast = () => useContext(ToastContext)
