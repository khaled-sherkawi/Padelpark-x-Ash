// Desktop screens (1100px and wider) show the 1440px design scaled to the screen width as a whole,
// smaller on laptops and larger on big monitors, exactly like the agreed design. CSS reads the factor from --desktop-zoom.
// --viewport is also set, for artwork that scales as one piece on tablet and phone.
const DESIGN_WIDTH = 1440

export function keepDesktopScale() {
  const update = () => {
    const width = document.documentElement.clientWidth
    document.documentElement.style.setProperty('--desktop-zoom', String(width / DESIGN_WIDTH))
    // the screen width as a plain number, for artwork that scales as one piece on tablet and phone
    document.documentElement.style.setProperty('--viewport', String(width))
  }
  update()
  window.addEventListener('resize', update)
}
