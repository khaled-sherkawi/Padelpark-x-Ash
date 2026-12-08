import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

// Figma overlay: centred, backdrop #014D3C at 70%, Move in from top, Ease out 300ms, backdrop click does nothing.
// Rendered outside the scaled page and scaled the same way, so it matches the design size.
// h is optional: without it the dialog grows with its content.
export default function Modal({ open, w, h, children, label, onClose }) {
  const [scale, setScale] = useState(() => document.documentElement.clientWidth / 1440)
  useEffect(() => {
    const on = () => setScale(document.documentElement.clientWidth / 1440)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  useEffect(() => {
    if (!open || !onClose) return undefined
    const key = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open, onClose])
  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])
  if (!open) return null
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={label} onClick={(e) => { if (onClose && e.target === e.currentTarget) onClose() }}
      style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(1,77,60,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pp-dim .3s ease-out' }}>
      <div style={{ animation: 'pp-drop .3s ease-out', maxHeight: '100vh' }}>
        <div style={{ position: 'relative', width: w, height: h, zoom: scale }}>{children}</div>
      </div>
    </div>,
    document.body,
  )
}
