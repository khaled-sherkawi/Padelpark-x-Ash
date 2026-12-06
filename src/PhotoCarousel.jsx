import { useState } from 'react'
import Modal from './Modal.jsx'
import { asset, fontStyle } from './Frame.jsx'
import { GREEN } from './ui.jsx'

const base = import.meta.env.BASE_URL
const EASE = 'cubic-bezier(.65,0,.35,1)'

// One photo card (Figma "Rectangle 194–197"): radius 53, drop shadow 0 7 4 @43%. Same size everywhere it's used.
export function PhotoCard({ src, alt, w, h, onClick, style }) {
  return (
    <button type="button" onClick={onClick} aria-label={alt} className="pp-photo"
      style={{ position: 'absolute', width: w, height: h, padding: 0, border: 0, borderRadius: 53, overflow: 'hidden', cursor: 'pointer',
        background: '#d9d9d9', boxShadow: '0 7px 4px rgba(0,0,0,0.43)', ...style }}>
      <img src={src} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </button>
  )
}

// Arrow from the design (Figma Vector 15, lime chevron); `flip` points it left
export function SlideArrow({ x, y, flip, label, onClick }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="pp-hit pp-plain"
      style={{ position: 'absolute', left: x - 10, top: y - 10, width: 41.4, height: 54.8, padding: 10, cursor: 'pointer', zIndex: 3 }}>
      <img src={asset('395:648', 'svg')} alt="" style={{ width: 21.4, height: 34.8, display: 'block', transform: flip ? 'scaleX(-1)' : 'none' }} />
    </button>
  )
}

// Looping row of equal photo cards; the arrows slide it one card at a time.
// photos: [{ src, alt }]; x, y, width: the visible row in frame coordinates; visible: cards shown at once.
export default function PhotoCarousel({ photos, x, y, width, h = 331, visible = 4, gap = 21.3, arrowY }) {
  const w = (width - gap * (visible - 1)) / visible
  const stepX = w + gap
  const [offset, setOffset] = useState(0)
  const [open, setOpen] = useState(null)
  const n = photos.length
  const pad = 20 // room for the shadow and hover lift inside the clipped window
  const keys = []
  for (let k = offset - 1; k <= offset + visible; k++) keys.push(k)
  const at = (k) => photos[((k % n) + n) % n]
  return (
    <>
      <div style={{ position: 'absolute', left: x - pad, top: y - pad, width: width + pad * 2, height: h + pad * 2, overflow: 'hidden' }}>
        {keys.map((k) => {
          const p = at(k)
          return (
            <PhotoCard key={k} src={p.src} alt={p.alt} w={w} h={h} onClick={() => setOpen(p)}
              style={{ left: pad + (k - offset) * stepX, top: pad, transition: `left .6s ${EASE}, transform .3s ease` }} />
          )
        })}
      </div>
      <SlideArrow x={x - 50.6} y={arrowY} flip label="Previous photos" onClick={() => setOffset((o) => o - 1)} />
      <SlideArrow x={x + width + 29.4} y={arrowY} label="Next photos" onClick={() => setOffset((o) => o + 1)} />
      <Lightbox photo={open} onClose={() => setOpen(null)} />
    </>
  )
}

// Shows one photo large over the page. photo: { src, alt }; fit 'cover' fills a rounded frame, 'contain' shows a cut-out picture
export function Lightbox({ photo, onClose, w = 560, h = 676, fit = 'cover' }) {
  const cover = fit === 'cover'
  return (
    <Modal open={!!photo} w={w} h={h} label={photo?.alt} onClose={onClose}>
      {photo && (
        <div style={{ position: 'absolute', inset: 0, borderRadius: cover ? 53 : 0, overflow: 'hidden', background: cover ? '#d9d9d9' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={photo.src} alt={photo.alt} style={cover ? { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } : { maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,.35))' }} />
          <button type="button" aria-label="Close" onClick={onClose} className="pp-hit"
            style={{ position: 'absolute', right: cover ? 26 : 0, top: cover ? 26 : 0, width: 42, height: 42, borderRadius: '50%', border: 0, background: '#ffffff', cursor: 'pointer', ...fontStyle('Poppins|Bold', 20), color: GREEN }}>×</button>
        </div>
      )}
    </Modal>
  )
}

export const CONNECT_PHOTOS = [
  { src: `${base}assets/connect-1.png`, alt: 'Players shaking hands after a match' },
  { src: `${base}assets/connect-2.png`, alt: 'Kids padel training session' },
  { src: `${base}assets/connect-3.png`, alt: 'Padel Park x Ash Lounge tournament winners' },
  { src: `${base}assets/connect-4.png`, alt: 'Evening match outside Ash Lounge' },
]
