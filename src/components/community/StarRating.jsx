// Five stars to pick a rating; hovering previews it
import { useState } from 'react'
import { StarIcon } from '../ui/Icons.jsx'
import styles from './StarRating.module.css'

export default function StarRating({ value, onChange }) {
  const [preview, setPreview] = useState(0)
  const shown = preview || value
  return (
    <div className={styles.stars} role="radiogroup" aria-label="Rating" onMouseLeave={() => setPreview(0)}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} type="button" role="radio" aria-checked={value === star} aria-label={`${star} star${star > 1 ? 's' : ''}`}
          className={`${styles.star} ${star <= shown ? styles.on : ''}`} onClick={() => onChange(star)} onMouseEnter={() => setPreview(star)}>
          <StarIcon />
        </button>
      ))}
    </div>
  )
}
