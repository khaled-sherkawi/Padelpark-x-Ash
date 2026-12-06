import { useState } from 'react'
import data from '../data/community.json'
import { Frame, Text, Img, fontStyle } from '../Frame.jsx'
import { Nav, Footer } from '../Chrome.jsx'
import Reviews, { COMMUNITY_LAYOUT, ReviewTabs, useReviewList, useCarousel, saveReview, shortName } from '../Reviews.jsx'
import { useCart } from '../cart.jsx'

const GREEN = '#014d3c'
const LIME = '#aed138'
const STAR = 'M8.55944 0L10.9064 5.79833L17.1189 6.2125L12.2869 10.2161L13.8056 16.2215L8.55944 12.9082L3.31333 16.2215L4.83194 10.2161L0 6.2125L6.2125 5.79833L8.55944 0Z'
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

// "Review us" form (Figma Frame 30): white fields and five rating stars on the dark green card
function ReviewForm({ onSubmit }) {
  const [f, setF] = useState({ name: '', email: '', text: '' })
  const [stars, setStars] = useState(0)
  const [hover, setHover] = useState(0)
  const field = { position: 'absolute', border: 0, borderRadius: 5, background: '#ffffff', ...fontStyle('Poppins|Regular', 15), color: GREEN, padding: '0 8px', boxSizing: 'border-box' }
  const submit = (e) => {
    e.preventDefault()
    const err = !f.name.trim() ? 'Please enter your name' : !emailOk(f.email) ? 'Please enter a valid email' : !stars ? 'Please choose a rating' : f.text.trim().length < 10 ? 'Please write a few more words in your review' : ''
    if (err) return onSubmit(null, err)
    onSubmit({ id: 'r' + Date.now(), name: f.name.trim(), text: f.text.trim(), stars, mine: true })
    setF({ name: '', email: '', text: '' }); setStars(0)
  }
  const shown = hover || stars
  return (
    <form onSubmit={submit} noValidate>
      <input aria-label="Name" className="pp-input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name"
        style={{ ...field, left: 225, top: 2416, width: 269, height: 26 }} />
      <input aria-label="Email" className="pp-input" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email"
        style={{ ...field, left: 225, top: 2461, width: 269, height: 26 }} />
      <textarea aria-label="Review" className="pp-input" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })}
        style={{ ...field, left: 152, top: 2541, width: 749, height: 167, padding: '8px 10px', resize: 'none', lineHeight: '22px' }} />
      <div role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((k) => (
          <button key={k} type="button" role="radio" aria-checked={stars === k} aria-label={`${k} star${k > 1 ? 's' : ''}`} className="pp-star"
            onClick={() => setStars(k)} onMouseEnter={() => setHover(k)}
            style={{ position: 'absolute', left: 596.4 + (k - 1) * 40, top: 2411, width: 31, height: 31, padding: 0, border: 0, background: 'none', cursor: 'pointer' }}>
            <svg width="25.3" height="24.2" viewBox="0 0 17.12 16.22" style={{ position: 'absolute', left: 2.9, top: 2.2 }}>
              <path d={STAR} fill={k <= shown ? LIME : '#ffffff'} style={{ transition: 'fill .15s ease' }} />
            </svg>
          </button>
        ))}
      </div>
      <button type="submit" className="pp-hit pp-btn"
        style={{ position: 'absolute', left: 778, top: 2761, width: 207, height: 36.3, borderRadius: 18.5, border: 0, padding: 0, background: GREEN, cursor: 'pointer' }}>
        <span style={{ ...fontStyle('Poppins|Bold', 18.9), color: LIME, lineHeight: 'normal' }}>Submit Review</span>
      </button>
    </form>
  )
}

export default function Community() {
  const { toast } = useCart()
  const [tab, setTab] = useState('court')
  const [formTab, setFormTab] = useState('ash')
  const list = useReviewList(tab)
  const n = list.length
  const { active, setActive, step, paused } = useCarousel(n, 1)
  const changeTab = (t) => { setTab(t); setActive(t === 'court' ? 1 : 0) }

  const onAction = (lk) => {
    if (lk.startsWith('#social:')) toast(`Our ${lk.slice(8)} page is coming soon. Follow us on Instagram @padelpark_lb`)
  }
  const onReview = (r, err) => {
    if (!r) return toast(err)
    saveReview(formTab, { ...r, name: shortName(r.name) })
    setTab(formTab); setActive(0)
    toast(`Thank you! Your review is now live under “${formTab === 'ash' ? 'At Ash Lounge' : 'On the court'}”`)
    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const arrow = (dir, label) => (n2, ox, oy) => (
    <button key={n2.i} type="button" aria-label={label} className="pp-hit pp-plain" onClick={() => step(dir)} disabled={n < 2}
      style={{ position: 'absolute', left: n2.rb[0] - ox, top: n2.rb[1] - oy, width: n2.rb[2], height: n2.rb[3], opacity: n < 2 ? 0.4 : 1 }}>
      <Img n={{ ...n2, rb: [0, 0, n2.rb[2], n2.rb[3]] }} ox={0} oy={0} ext="png" />
    </button>
  )

  const custom = {
    nav: () => <Nav key="nav" />,
    footer: (n2) => <Footer key="footer" top={n2.b[1]} />,
    reviews: () => (
      <div key="reviews" onMouseEnter={() => { paused.current = true }} onMouseLeave={() => { paused.current = false }}>
        <Reviews list={list} active={active} go={setActive} layout={COMMUNITY_LAYOUT} />
      </div>
    ),
    '337:663': () => <ReviewTabs key="tabs" x={1003} y={1517} s={207.8 / 257} tab={tab} setTab={changeTab} />,
    '337:680': (n2, ox, oy) => <Text key={n2.i} n={{ ...n2, sg: [{ ...n2.sg[0], s: n ? `${active + 1} of ${n}` : '0 of 0' }] }} ox={ox} oy={oy} />,
    '337:676': arrow(-1, 'Previous review'),
    '337:678': arrow(1, 'Next review'),
    // the form reviews Ash Lounge or the courts; same tabs as the carousel above
    reviewform: () => <ReviewForm key="form" onSubmit={onReview} />,
    '330:1368': (n2, ox, oy) => <Text key={n2.i} n={{ ...n2, sg: [{ ...n2.sg[0], s: formTab === 'ash' ? 'Been to Ash Lounge? Tell us what you think.' : 'Played on our courts? Tell us how it went.' }] }} ox={ox} oy={oy} />,
  }
  return (
    <Frame data={data} custom={custom} onAction={onAction}>
      <span id="find-us" style={{ position: 'absolute', top: 736, left: 0, width: 1, height: 1 }} />
      <span id="reviews" style={{ position: 'absolute', top: 1440, left: 0, width: 1, height: 1 }} />
      <ReviewTabs x={728} y={2281} tab={formTab === 'ash' ? 'ash' : 'court'} setTab={setFormTab} />
      <span id="review-us" style={{ position: 'absolute', top: 2160, left: 0, width: 1, height: 1 }} />
    </Frame>
  )
}
