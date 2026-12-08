// Smoothly scrolls the window to an element with this id (block: 'start' | 'center'), after an optional delay
export function scrollToId(id, { block = 'start', delay = 0 } = {}) {
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block }), delay)
}
