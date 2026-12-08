import { useEffect, useRef, useState } from 'react'

// Carousel with autoplay; `list` decides how many cards there are ("x of n")
export function useCarousel(n, start = 0, ms = 5000) {
  const [active, setActive] = useState(Math.min(start, Math.max(n - 1, 0)))
  const paused = useRef(false)
  useEffect(() => { if (active > n - 1) setActive(0) }, [n, active])
  useEffect(() => {
    if (n < 2) return undefined
    const t = setInterval(() => { if (!paused.current && !document.hidden) setActive((a) => (a + 1) % n) }, ms)
    return () => clearInterval(t)
  }, [active, n, ms])
  const step = (d) => n && setActive((a) => (a + d + n) % n)
  return { active, setActive, step, paused }
}
