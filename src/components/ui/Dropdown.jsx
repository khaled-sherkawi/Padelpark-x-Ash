// Themed dropdown used for every choice list on the site (dates, times, durations, players).
// options: [{ value, label }]. Pass `renderTrigger` to draw your own closed state (the homepage booking bar does);
// otherwise it shows the dark green field from the design.
import { useEffect, useRef, useState } from 'react'
import { ChevronIcon } from './Icons.jsx'
import styles from './Dropdown.module.css'

export default function Dropdown({ label, value, options, onChange, renderTrigger, listWidth, className = '' }) {
  const [open, setOpen] = useState(false)
  const [highlighted, setHighlighted] = useState(-1)
  const wrapper = useRef(null)
  const list = useRef(null)
  const selectedIndex = options.findIndex((option) => String(option.value) === String(value))
  const selected = options[selectedIndex]

  // close when clicking anywhere else
  useEffect(() => {
    if (!open) return undefined
    setHighlighted(selectedIndex)
    const closeOutside = (event) => { if (!wrapper.current?.contains(event.target)) setOpen(false) }
    document.addEventListener('mousedown', closeOutside)
    return () => document.removeEventListener('mousedown', closeOutside)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  // scroll inside the list only (scrollIntoView would also move the page)
  const reveal = (index, center = false) => {
    const ul = list.current
    const item = ul?.children[index]
    if (!item) return
    if (center) ul.scrollTop = item.offsetTop - ul.clientHeight / 2 + item.offsetHeight / 2
    else if (item.offsetTop < ul.scrollTop) ul.scrollTop = item.offsetTop
    else if (item.offsetTop + item.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = item.offsetTop + item.offsetHeight - ul.clientHeight
  }
  useEffect(() => { if (open && selectedIndex >= 0) reveal(selectedIndex, true) }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (optionValue) => { onChange(optionValue); setOpen(false) }

  const handleKeys = (event) => {
    if (event.key === 'Escape') { setOpen(false); return }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) { setOpen(true); return }
      const next = Math.max(0, Math.min(options.length - 1, highlighted + (event.key === 'ArrowDown' ? 1 : -1)))
      setHighlighted(next)
      reveal(next)
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (open && highlighted >= 0) choose(options[highlighted].value)
      else setOpen(true)
    }
  }

  return (
    <div ref={wrapper} className={`${styles.dropdown} ${open ? styles.open : ''} ${className}`}>
      <button type="button" className={styles.trigger} aria-haspopup="listbox" aria-expanded={open} aria-label={label}
        onClick={() => setOpen(!open)} onKeyDown={handleKeys}>
        {renderTrigger ? renderTrigger({ open, selected }) : (
          <span className={styles.field}>
            <span className={styles.value}>{selected?.label}</span>
            <ChevronIcon className={styles.chevron} width={20.4} height={10.4} strokeWidth={1.5} />
          </span>
        )}
      </button>
      {open && (
        <ul ref={list} role="listbox" aria-label={label} className={styles.list} style={listWidth ? { width: listWidth } : undefined}>
          {options.map((option, index) => (
            <li key={option.value} role="option" aria-selected={index === selectedIndex}
              className={`${styles.option} ${index === highlighted ? styles.highlighted : ''}`}
              onMouseEnter={() => setHighlighted(index)}
              onMouseDown={(event) => { event.preventDefault(); choose(option.value) }}>
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
