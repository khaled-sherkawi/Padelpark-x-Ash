// The small message bar at the bottom of the screen ("Booked!", "Added to your order"...)
import { createContext, useCallback, useRef, useState } from 'react'
import styles from './Toast.module.css'

export const ToastContext = createContext(() => {})

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('')
  const timer = useRef()

  const showToast = useCallback((text) => {
    setMessage(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 2800)
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className={`${styles.toast} ${message ? styles.visible : ''}`} role="status" aria-live="polite">{message}</div>
    </ToastContext.Provider>
  )
}
