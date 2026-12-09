// Everything on the Ash Lounge menu page. Prices: under 1000 = dollars, 1000 and up = Lebanese pounds.

// filter chips under the hero; each one scrolls to its part of the menu
// x and width are each chip's place on the 1440px design
export const MENU_FILTERS = [
  { label: 'All', target: 'menu-all', x: 224, width: 67.8 },
  { label: 'Iced', target: 'menu-iced', x: 307.5, width: 83.5 },
  { label: 'Filtered Coffee', target: 'menu-hot', x: 406.8, width: 188.6 },
  { label: 'Hot', target: 'menu-hot', x: 611.1, width: 76.1 },
  { label: 'Shakes', target: 'menu-shakes', x: 702.9, width: 111.7 },
  { label: 'Frappe', target: 'menu-smoothies', x: 830.3, width: 111.7 },
  { label: 'Refreshers', target: 'menu-refreshers', x: 957.6, width: 144.7 },
  { label: 'Shisha', target: 'shisha', x: 1118.1, width: 100.9 },
]

export const CAPTURE_PHOTOS = ['menu/capture-1.png', 'menu/capture-2.png', 'menu/capture-3.png', 'menu/capture-4.png', 'menu/capture-5.png']

// nameX = where the name starts on the card; cup = where the cup photo sits on top of the card (it rises above the card's top edge)
export const BEST_SELLERS = [
  { name: 'Iced Spanish Latte', nameX: 35, price: 5, caffeine: '95 mg', image: 'menu/best-iced-spanish-latte.png', cup: { x: 48, y: -93, width: 172, height: 233 } },
  { name: 'Matcha Frappe', nameX: 54, price: 5, caffeine: '95 mg', image: 'menu/best-matcha-frappe.png', cup: { x: 45, y: -93, width: 172, height: 233 } },
  { name: 'Hot Spanish Latte', nameX: 32, price: 5, caffeine: '95 mg', image: 'menu/best-hot-spanish-latte.png', cup: { x: 63, y: -84, width: 158, height: 215 } },
  { name: 'Pango Milkshake', nameX: 29, price: 5, caffeine: '95 mg', image: 'menu/best-pango-milkshake.png', cup: { x: 61, y: -93, width: 172, height: 233 } },
]

export const FEATURED_ICED = { name: 'Golden Ash', description: 'Our signature iced latte.', price: 400000, image: 'menu/golden-ash.png' }

export const ICED_LATTES = [
  { name: 'Iced Latte', price: 450000, image: 'menu/iced-latte.png' },
  { name: 'Matcha Latte', price: 450000, image: 'menu/matcha-latte.png' },
  { name: 'Spanish Latte', price: 450000, image: 'menu/spanish-latte.png' },
]

// card = where the card sits in the row (from the section's left edge), photo = its place in the card,
// heartX = the heart's left edge in the card; the design's cards are slightly different widths
export const HOT_DRINKS = [
  { id: 'cappuccino-1', name: 'Cappuccino', price: 400000, image: 'menu/hot-cup-garden.png', card: { x: 0, width: 231 }, photo: { x: 26, width: 178 }, heartX: 184 },
  { id: 'cappuccino-2', name: 'Cappuccino', price: 400000, image: 'menu/hot-cup-garden.png', card: { x: 239, width: 232 }, photo: { x: 25, width: 178 }, heartX: 184 },
  { id: 'green-tea', name: 'Green Tea', price: 300000, image: 'menu/hot-cup-garden.png', card: { x: 478, width: 234 }, photo: { x: 26, width: 178 }, heartX: 184 },
  { id: 'espresso', name: 'Espresso', price: 400000, image: 'menu/hot-cup-garden-wide.png', card: { x: 720, width: 238 }, photo: { x: 25, width: 186 }, heartX: 191 },
  { id: 'vanilla-latte', name: 'Vanilla Latte', price: 400000, image: 'menu/hot-cup-garden-wide.png', card: { x: 965, width: 231 }, photo: { x: 23, width: 186 }, heartX: 192 },
]

export const SHAKES = ['Chocolate', 'Black Velvet', 'Ash Nut', 'Pango', 'Banana'].map((name) => ({ name, price: 400000 }))

// each refresher card is drawn from layered art: the splash behind, then the cup in front;
// nameX / priceX / cupX are where the design places them on that card
export const REFRESHERS = [
  { name: 'Ginberry', price: 4, nameX: 39, priceX: 311, art: [{ image: 'menu/ginberry-splash.png', x: -74, y: -63, width: 530, height: 502 }], cup: 'menu/ginberry-cup.png', cupX: 56 },
  { name: 'Lemonade', price: 4, nameX: 46, priceX: 318, art: [{ image: 'menu/lemonade-splash.png', x: -24, y: -24, width: 399, height: 434 }], cup: 'menu/lemonade-cup.png', cupX: 58 },
  {
    name: 'Dragelon', price: 4, nameX: 44, priceX: 316, cup: 'menu/dragelon-cup.png', cupX: 66,
    art: [
      { image: 'menu/dragelon-fruit-back.png', x: 133, y: -3, width: 237, height: 316 },
      { image: 'menu/dragelon-fruit-front.png', x: -11, y: 85, width: 242, height: 273 },
    ],
  },
]

export const SMOOTHIES = [
  { name: 'Chocolate', image: 'menu/smoothie-chocolate.png' },
  { name: 'Black Velvet', image: 'menu/smoothie-black-velvet.png' },
  { name: 'Pango', image: 'menu/smoothie-pango.png' },
  { name: 'Ash Nut', image: 'menu/smoothie-ash-nut.png' },
  { name: 'Strawberry', image: 'menu/smoothie-strawberry.png' },
  { name: 'Banana', image: 'menu/smoothie-banana.png' },
].map((smoothie) => ({ ...smoothie, price: 4 }))

export const SHISHA = [
  { name: 'All Flavors', price: 550000 },
  { name: 'Refill', price: 250000 },
  { name: 'Ajami', price: 650000 },
]

// shisha prices are written "550,000 L.L." on the menu
export const formatLira = (price) => `${price.toLocaleString('en-US')} L.L.`
