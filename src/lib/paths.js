// Where files live: design assets (icons, artwork) and clean photos

// Turns a Figma node id into the file name used in /public/assets
export const assetName = (id) => id.replace(/[:;]/g, '-')
export const asset = (id, ext = 'png') => `${import.meta.env.BASE_URL}assets/${assetName(id)}.${ext}`

// Photos are plain pictures; their frames (radius, border, shadow) are drawn in code by Photo
const base = import.meta.env.BASE_URL

export const photoUrl = (src) => `${base}photos/${src}.png`

// finds a layer anywhere in a page's data by its id
export function findNode(list, id) {
  for (const n of list) {
    if (n.i === id) return n
    const hit = n.c && findNode(n.c, id)
    if (hit) return hit
  }
  return null
}
