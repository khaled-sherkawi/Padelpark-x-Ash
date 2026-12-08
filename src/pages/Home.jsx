import { useState } from 'react'
import data from '../data/home.json'
import { Frame, Node, Text, Img } from '../components/Frame.jsx'
import { asset, findNode, photoUrl } from '../lib/paths.js'
import { Dropdown } from '../components/ui.jsx'
import { LIME, txt } from '../lib/theme.js'
import LoyaltyCard from '../components/LoyaltyCard.jsx'
import { Nav, Footer } from '../components/Chrome.jsx'
import Reviews, { ReviewTabs } from '../components/Reviews.jsx'
import { HOME_LAYOUT } from '../lib/reviewLayouts.js'
import { useReviewList } from '../lib/reviews.js'
import { useCarousel } from '../lib/useCarousel.js'
import { useCart } from '../components/cart.jsx'
import { HOURS, PLAYERS, playersLabel, upcomingDays } from '../lib/booking.js'
import PhotoCarousel, { Lightbox } from '../components/PhotoCarousel.jsx'
import { CONNECT_PHOTOS } from '../lib/photos.js'

const ANCHORS = { about: 5034, events: 934, menu: 1519, loyalty: 2983, reviews: 5543, gallery: 6060, contact: 6313, connect: 6415 }

// "The Perfect Cup": the three cups turn around the ring; the one on the right is the featured drink
const CUPS = [
  { img: '395:627', name: 'Iced Spanish', full: 'Iced Spanish Latte', price: 5 },
  { img: '395:628', name: 'Strawberry', full: 'Strawberry Smoothie', price: 4 },
  { img: '395:629', name: 'Matcha Frappe', full: 'Matcha Frappe', price: 5 },
]
const SLOTS = [ // right (featured), bottom, top: Figma positions of 395:627 / 628 / 629
  { x: 871.1, y: 1738.9, w: 174.8, h: 236.9 },
  { x: 760.6, y: 1983.4, w: 143, h: 194.1 },
  { x: 760.6, y: 1559.2, w: 143, h: 192.5 },
]

// one of the three hero fields (DATE / TIME / PLAYERS): the design's label, value and chevron stay visible,
// the themed dropdown opens underneath
function HeroPicker({ x, w, label, value, options, onChange }) {
  return (
    <Dropdown label={label} value={value} options={options} onChange={onChange} listWidth={230}
      style={{ left: x, top: 699, width: w, height: 65.7 }} trigger={() => <span className="pp-hero-hit" style={{ position: 'absolute', inset: 0, borderRadius: 12 }} />} />
  )
}

// "Meet us here" map: hover shows an overlay with a button to open the location in Google Maps
const MAPS = 'https://maps.app.goo.gl/4gS6V43zwSDdDsBH6'
function MapCard({ n, ox, oy }) {
  const [x, y, w, h] = n.b
  return (
    <a href={MAPS} target="_blank" rel="noreferrer" className="pp-map" aria-label="Open our location in Google Maps"
      style={{ position: 'absolute', left: x - ox, top: y - oy, width: w, height: h, borderRadius: 39.7, overflow: 'hidden', display: 'block' }}>
      <img src={asset('395:768')} alt="Map to Padel Park x Ash Lounge" draggable={false} style={{ width: '100%', height: '100%', display: 'block' }} />
      <span className="pp-map-veil" style={{ position: 'absolute', inset: 0, background: 'rgba(1,77,60,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span className="pp-button" style={{ height: 52, padding: '0 26px', borderRadius: 100, background: LIME, display: 'inline-flex', alignItems: 'center', ...txt('Poppins|Bold', 16) }}>Open in Google Maps</span>
      </span>
    </a>
  )
}

export default function Home() {
  const { add } = useCart()
  const [tab, setTab] = useState('court')
  const list = useReviewList(tab)
  const n = list.length
  const { active, setActive, step, paused } = useCarousel(n, tab === 'court' ? 1 : 0)
  const changeTab = (t) => { setTab(t); setActive(t === 'court' ? 1 : 0) }

  const days = upcomingDays()
  const [date, setDate] = useState(days[0].iso)
  const [time, setTime] = useState('6:00 PM')
  const [players, setPlayers] = useState(4)
  const day = days.find((d) => d.iso === date) || days[0]
  const bookUrl = `/court-booking?date=${date}&time=${encodeURIComponent(time)}&players=${players}`

  const [photo, setPhoto] = useState(null) // gallery strip photo shown large
  const onAction = (lk) => { if (lk.startsWith('#photo:')) setPhoto(lk.slice(7)) }
  const [front, setFront] = useState(0) // which cup sits in the featured (right) slot
  const slotOf = (i) => (i - front + 3) % 3
  const cup = CUPS[front]

  const arrow = (dir, label) => (n2, ox, oy) => (
    <button key={n2.i} type="button" aria-label={label} className="pp-hit pp-plain" onClick={() => step(dir)} disabled={n < 2}
      style={{ position: 'absolute', left: n2.rb[0] - ox, top: n2.rb[1] - oy, width: n2.rb[2], height: n2.rb[3], opacity: n < 2 ? 0.4 : 1 }}>
      <Img n={{ ...n2, rb: [0, 0, n2.rb[2], n2.rb[3]] }} ox={0} oy={0} ext="svg" />
    </button>
  )
  const swapText = (s) => (n2, ox, oy) => <Text key={n2.i} n={{ ...n2, sg: [{ ...n2.sg[0], s }] }} ox={ox} oy={oy} />

  const custom = {
    nav: () => <Nav key="nav" />,
    footer: (n2) => <Footer key="footer" top={n2.b[1]} />,
    // hero booking widget
    '395:600': swapText(day.short),
    '395:599': swapText(time),
    '395:598': swapText(playersLabel(players)),
    '395:608': (n2, ox, oy) => <Node key={n2.i} n={{ ...n2, lk: bookUrl }} ox={ox} oy={oy} />,
    // cups carousel
    '395:627': (n2, ox, oy) => CUPS.map((c, i) => {
      const s = SLOTS[slotOf(i)]
      const featured = slotOf(i) === 0
      return (
        <button key={c.img} type="button" aria-label={`Show ${c.full}`} onClick={() => setFront(i)} className="pp-cup"
          style={{ position: 'absolute', left: s.x - ox, top: s.y - oy, width: s.w, height: s.h, padding: 0, border: 0, background: 'none', cursor: featured ? 'default' : 'pointer', zIndex: featured ? 3 : 2,
            transition: 'left .7s cubic-bezier(.65,0,.35,1), top .7s cubic-bezier(.65,0,.35,1), width .7s cubic-bezier(.65,0,.35,1), height .7s cubic-bezier(.65,0,.35,1)' }}>
          <img src={asset(c.img)} alt={c.full} draggable={false} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain' }} />
        </button>
      )
    }),
    '395:628': () => null,
    '395:629': () => null,
    '395:622': (n2, ox, oy) => <div key={'cupname' + front} style={{ animation: 'pp-fade .5s ease' }}>{swapText(cup.name)({ ...n2, w: 0 }, ox, oy)}</div>,
    '395:630': (n2, ox, oy) => <div key={'cupprice' + front} style={{ animation: 'pp-fade .5s ease' }}>{swapText(`${cup.price}$`)(n2, ox, oy)}</div>,
    '395:631': (n2) => (
      <button key={n2.i} type="button" aria-label={`Add ${cup.full} to cart`} onClick={() => add(cup.full, cup.price)} className="pp-hit"
        style={{ position: 'absolute', left: n2.b[0], top: n2.b[1], width: n2.b[2], height: n2.b[3], borderRadius: '50%', border: 0, padding: 0, background: '#d9d9d9', cursor: 'pointer' }} />
    ),
    // "Let us Connect" photos: one reusable card size, arrows slide the row
    '395:639': () => <PhotoCarousel key="connect" photos={CONNECT_PHOTOS} x={120} y={2470} width={1200} arrowY={2609.7} />,
    '395:648': () => null, // the carousel draws its own arrows
    // loyalty card and map, rebuilt as components
    '395:894': () => <LoyaltyCard key="loyalty" x={760.3} y={3142.7} />,
    '395:904': (n2, ox, oy) => <Node key={n2.i} n={{ ...n2, lk: '/profile' }} ox={ox} oy={oy} />,
    '395:766': (n2, ox, oy) => <MapCard key={n2.i} n={n2} ox={ox} oy={oy} />,
    // reviews
    '395:668': () => (
      <div key="reviews" onMouseEnter={() => { paused.current = true }} onMouseLeave={() => { paused.current = false }}>
        <Reviews list={list} active={active} go={setActive} layout={HOME_LAYOUT} />
      </div>
    ),
    '395:662': () => null,
    '395:694': () => null,
    '395:680': () => null,
    '395:659': () => null,
    '395:660': () => null,
    '395:687': () => <ReviewTabs key="tabs" x={1063} y={5622} tab={tab} setTab={changeTab} />,
    '395:686': (n2, ox, oy) => <Text key={n2.i} n={{ ...n2, sg: [{ ...n2.sg[0], s: n ? `${active + 1} of ${n}` : '0 of 0' }] }} ox={ox} oy={oy} />,
    '395:682': arrow(-1, 'Previous review'),
    '395:684': arrow(1, 'Next review'),
  }
  return (
    <Frame data={data} custom={custom} onAction={onAction}>
      <HeroPicker x={456} w={134} label="Date" value={date} options={days.map((d) => [d.iso, d.long])} onChange={setDate} />
      <HeroPicker x={605} w={140} label="Time" value={time} options={HOURS.map((h) => [h, h])} onChange={setTime} />
      <HeroPicker x={760} w={140} label="Players" value={players} options={PLAYERS.map((p) => [p, playersLabel(p)])} onChange={(v) => setPlayers(Number(v))} />
      <Lightbox photo={photo && { src: photoUrl(findNode(data.c, photo).ph.src), alt: 'Your picture' }} onClose={() => setPhoto(null)} w={480} h={607} />
      {Object.entries(ANCHORS).map(([k, y]) => <span key={k} id={k} style={{ position: 'absolute', top: y, left: 0, width: 1, height: 1 }} />)}
    </Frame>
  )
}
