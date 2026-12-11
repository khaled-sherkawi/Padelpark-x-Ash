// Small line icons drawn in code
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

export function ChevronIcon({ color = 'currentColor', width = 16.5, height = 8.4, strokeWidth = 1.2, className }) {
  return (
    <svg className={className} width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }} aria-hidden="true">
      <path d={`M0.6 0.6 L${width / 2} ${height - 0.6} L${width - 0.6} 0.6`} stroke={color} strokeWidth={strokeWidth} {...line} />
    </svg>
  )
}

export function DownloadIcon({ color = 'currentColor', size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} strokeWidth="2.2" {...line} aria-hidden="true">
      <path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 20h16" />
    </svg>
  )
}

export function CupIcon({ color = 'currentColor', size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} strokeWidth="2" {...line} aria-hidden="true">
      <path d="M5 7h14l-1.6 13a1.5 1.5 0 0 1-1.5 1.3H8.1a1.5 1.5 0 0 1-1.5-1.3L5 7z" /><path d="M4 7h16" /><path d="M14 7l1.5-5" /><path d="M6 12h12" />
    </svg>
  )
}

export function MenuIcon({ open, color = 'currentColor', size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} strokeWidth="2.4" {...line} aria-hidden="true">
      {open ? <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
    </svg>
  )
}

// the design's five-point star (rating stars and review cards); size it with CSS or width/height
// Five-point star with soft rounded points (like the stars in the Figma review cards)
export function StarIcon({ color = 'currentColor', className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.6l2.83 5.95 6.53.8-4.8 4.5 1.24 6.47L12 17.15l-5.8 3.17 1.24-6.47-4.8-4.5 6.53-.8z"
        fill={color} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function CloseIcon({ color = 'currentColor', size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} strokeWidth="2.4" {...line} aria-hidden="true">
      <path d="M6 6l12 12" /><path d="M18 6L6 18" />
    </svg>
  )
}

// Small green square with an arrow pointing up-right ("View More | Register")
export function ExternalIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 15 15" aria-hidden="true">
      <rect width="15" height="15" rx="1.5" fill="#014d3c" />
      <path d="M4.5 10.5l6-6M6 4.5h4.5V9" stroke="#ffffff" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Thick lime chevron used by the photo carousels
export function SlideArrowIcon({ direction = 'right' }) {
  return (
    <svg width="22" height="35" viewBox="0 0 22 35" aria-hidden="true" style={{ transform: direction === 'left' ? 'scaleX(-1)' : undefined }}>
      <path d="M2.6 2.3l14 16-14 14" stroke="#aed138" strokeWidth="7" fill="none" />
    </svg>
  )
}

export function CalendarIcon({ color = 'currentColor', size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 45 45" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.6 6.6h31c2.4 0 4.4 1.9 4.4 4.3v25.7c0 2.4-2 4.3-4.4 4.3h-31c-2.4 0-4.4-1.9-4.4-4.3V10.9c0-2.4 2-4.3 4.4-4.3z" />
      <path d="M31 2.2v8.8M13.3 2.2v8.8M2.2 19.9H42" />
    </svg>
  )
}
