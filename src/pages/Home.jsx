import { useState } from 'react'
import data from '../data/home.json'
import { Frame, Text, Img } from '../Frame.jsx'
import { Nav, Footer, MAIN_NAV } from '../Chrome.jsx'
import Reviews, { REVIEWS, HOME_LAYOUT, ReviewTabs, useAshReviews, useCarousel } from '../Reviews.jsx'

const ANCHORS = { about: 5034, gallery: 2182, contact: 6313, events: 934, menu: 1519, loyalty: 2983, reviews: 5543 }

export default function Home() {
  const [tab, setTab] = useState('court')
  const ash = useAshReviews()
  const list = tab === 'court' ? REVIEWS : ash
  const n = list.length
  const { active, setActive, step, paused } = useCarousel(n, 1)
  const changeTab = (t) => { setTab(t); setActive(t === 'court' ? 1 : 0) }

  const arrow = (dir, label) => (n2, ox, oy) => (
    <button key={n2.i} type="button" aria-label={label} className="pp-hit pp-plain" onClick={() => step(dir)} disabled={n < 2}
      style={{ position: 'absolute', left: n2.rb[0] - ox, top: n2.rb[1] - oy, width: n2.rb[2], height: n2.rb[3], opacity: n < 2 ? 0.4 : 1 }}>
      <Img n={{ ...n2, rb: [0, 0, n2.rb[2], n2.rb[3]] }} ox={0} oy={0} ext="svg" />
    </button>
  )

  const custom = {
    nav: () => <Nav key="nav" {...MAIN_NAV} active="HOME" />,
    footer: (n2) => <Footer key="footer" top={n2.b[1]} />,
    // animated reviews carousel replaces the three static cards, the centre avatar and the progress bar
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
    <Frame data={data} custom={custom}>
      {Object.entries(ANCHORS).map(([k, y]) => <span key={k} id={k} style={{ position: 'absolute', top: y, left: 0, width: 1, height: 1 }} />)}
    </Frame>
  )
}
