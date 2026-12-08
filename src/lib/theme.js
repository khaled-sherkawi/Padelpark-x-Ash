// Brand colours, fonts and small style helpers shared by every component

const WEIGHTS = { Thin: 100, ExtraLight: 200, Light: 300, Regular: 400, Medium: 500, SemiBold: 600, 'Semi Bold': 600, Bold: 700, ExtraBold: 800, 'Extra Bold': 800, Black: 900 }
const FAMILY = {
  Poppins: "'Poppins', sans-serif",
  'Bebas Neue': "'Bebas Neue', sans-serif",
  'Big Shoulders Display': "'Big Shoulders Display', sans-serif",
  Comfortaa: "'Comfortaa', sans-serif",
  Inter: "'Inter', sans-serif",
}

// 'Poppins|Bold', 18 -> CSS font properties
export function fontStyle(f, z) {
  const [fam, st] = f.split('|')
  return { fontFamily: FAMILY[fam] || fam, fontWeight: WEIGHTS[st] || 400, fontSize: z }
}

export const GREEN = '#014d3c'
export const LIME = '#aed138'
export const LEAF = '#83be42'
export const CREAM = '#f3efe6'
export const abs = (x, y, w, h) => ({ position: 'absolute', left: x, top: y, width: w, height: h })
export const RED = '#c0392b' // form errors
// absolute box and text style shortcuts
export const txt = (f, z, color = GREEN) => ({ ...fontStyle(f, z), color, lineHeight: 'normal', margin: 0 })

// every page ends with the shared footer, 1440 x 428
export const FOOTER_H = 428
