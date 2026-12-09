// Index for a looping carousel. With autoplay it moves on by itself, and waits while the pointer is over it
// or the tab is in the background.
import { useCallback, useEffect, useState } from 'react'

export function useCarousel(count, { autoplayMs = 0, startIndex = 0 } = {}) {
  const [index, setIndex] = useState(Math.min(startIndex, Math.max(count - 1, 0)))
  const [paused, setPaused] = useState(false)
  const go = useCallback((step) => setIndex((i) => (count ? (i + step + count) % count : 0)), [count])

  // restarts after every move, so a click on an arrow gets a full pause before the next automatic move
  useEffect(() => {
    if (!autoplayMs || paused || count < 2) return undefined
    const timer = setInterval(() => { if (!document.hidden) go(1) }, autoplayMs)
    return () => clearInterval(timer)
  }, [autoplayMs, paused, count, go, index])

  // the list can shrink (switching tabs): keep the index inside it
  useEffect(() => { if (index > count - 1) setIndex(0) }, [count, index])

  return {
    index,
    setIndex,
    next: () => go(1),
    previous: () => go(-1),
    pauseProps: { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false) },
  }
}
