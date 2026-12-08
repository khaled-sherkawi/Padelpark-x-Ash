import { useEffect, useState } from 'react'
import data from '../data/community.json'
import { Frame, Node, Text, Img } from '../components/Frame.jsx'
import { fontStyle, GREEN, LIME, txt } from '../lib/theme.js'
import { asset, photoUrl } from '../lib/paths.js'
import { Avatar, Button } from '../components/ui.jsx'
import { scrollToId } from '../lib/dom.js'
import SocialCard from '../components/SocialCard.jsx'
import { Nav, Footer } from '../components/Chrome.jsx'
import { useAccount, emailOk } from '../lib/account.js'
import Reviews, { ReviewTabs } from '../components/Reviews.jsx'
import { COMMUNITY_LAYOUT } from '../lib/reviewLayouts.js'
import { useReviewList, saveReview, shortName, findMyReview } from '../lib/reviews.js'
import { useCarousel } from '../lib/useCarousel.js'
import { useCart } from '../components/cart.jsx'

const STAR = 'M8.55944 0L10.9064 5.79833L17.1189 6.2125L12.2869 10.2161L13.8056 16.2215L8.55944 12.9082L3.31333 16.2215L4.83194 10.2161L0 6.2125L6.2125 5.79833L8.55944 0Z'

// "Review us" form (Figma Frame 30): white fields and five rating stars on the dark green card.
// Signed in members see their own name, email and photo filled in and locked.
// Members have one review per business: when they already reviewed this one, it loads here to edit and update.
function ReviewForm({ place, onSubmit }) {
  const { session, profile } = useAccount()
  const mine = session ? findMyReview(place, session.email) : undefined
  const [typed, setF] = useState({ name: '', email: '', text: '' })
  const f = session ? { ...typed, name: profile.name || session.name, email: session.email } : typed
  const [stars, setStars] = useState(0)
  const [hover, setHover] = useState(0)
  // load the member's existing review for this business (or clear) when the tab or account changes
  useEffect(() => { setF((t) => ({ ...t, text: mine?.text || '' })); setStars(mine?.stars || 0) }, [place, session?.email, mine?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const field = { position: 'absolute', border: 0, borderRadius: 5, background: '#ffffff', ...fontStyle('Poppins|Regular', 15), color: GREEN, padding: '0 8px', boxSizing: 'border-box' }
  const submit = (e) => {
    e.preventDefault()
    const err = !f.name.trim() ? 'Please enter your name' : !emailOk(f.email) ? 'Please enter a valid email' : !stars ? 'Please choose a rating' : f.text.trim().length < 10 ? 'Please write a few more words in your review' : ''
    if (err) return onSubmit(null, err)
    onSubmit({ id: 'r' + Date.now(), name: f.name.trim(), text: f.text.trim(), stars, mine: true, owner: session?.email, photo: session ? profile.photo : undefined }, '', !!mine)
    if (!session) { setF({ name: '', email: '', text: '' }); setStars(0) }
    return undefined
  }
  const shown = hover || stars
  const locked = { background: 'rgba(255,255,255,0.82)', cursor: 'default' }
  return (
    <form onSubmit={submit} noValidate>
      {session && (
        <div style={{ position: 'absolute', left: 520, top: 2453, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar size={38} photo={profile.photo} name={session.name} />
          <span style={{ ...txt('Poppins|Medium', 14, '#ffffff'), whiteSpace: 'nowrap' }}>{mine ? 'Editing your review as' : 'Reviewing as'} {shortName(f.name)}</span>
        </div>
      )}
      <input aria-label="Name" className="pp-input" value={f.name} onChange={(e) => setF({ ...typed, name: e.target.value })} autoComplete="name" readOnly={!!session}
        style={{ ...field, ...(session ? locked : null), left: 225, top: 2416, width: 269, height: 26 }} />
      <input aria-label="Email" className="pp-input" type="email" value={f.email} onChange={(e) => setF({ ...typed, email: e.target.value })} autoComplete="email" readOnly={!!session}
        style={{ ...field, ...(session ? locked : null), left: 225, top: 2461, width: 269, height: 26 }} />
      <textarea aria-label="Review" className="pp-input" value={f.text} onChange={(e) => setF({ ...typed, text: e.target.value })}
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
      <div style={{ position: 'absolute', left: 778, top: 2761 }}>
        <Button type="submit" variant="green" style={{ width: 207, height: 36.3, fontSize: 18.9 }}>{mine ? 'Update Review' : 'Submit Review'}</Button>
      </div>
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
  const onReview = (r, err, updated) => {
    if (!r) return toast(err)
    saveReview(formTab, { ...r, name: shortName(r.name) })
    setTab(formTab); setActive(0)
    const where = formTab === 'ash' ? 'At Ash Lounge' : 'On the court'
    toast(updated ? `Your review under “${where}” is updated` : `Thank you! Your review is now live under “${where}”`)
    scrollToId('reviews')
  }

  const arrow = (dir, label) => (n2, ox, oy) => (
    <button key={n2.i} type="button" aria-label={label} className="pp-hit pp-plain" onClick={() => step(dir)} disabled={n < 2}
      style={{ position: 'absolute', left: n2.rb[0] - ox, top: n2.rb[1] - oy, width: n2.rb[2], height: n2.rb[3], opacity: n < 2 ? 0.4 : 1 }}>
      <Img n={{ ...n2, rb: [0, 0, n2.rb[2], n2.rb[3]] }} ox={0} oy={0} ext="png" />
    </button>
  )

  const court = formTab === 'court'
  const custom = {
    // social cards rebuilt as one component (different photo, tilt and link each)
    '333:548': () => <SocialCard key="ig" cx={294} cy={1132} img="/assets/social-1.png" label="Instagram" rotate={-3.3} href="https://instagram.com/padelpark_lb" />,
    '333:558': () => <SocialCard key="fb" cx={724.5} cy={1132.5} img="/assets/social-2.png" label="Facebook" rotate={4} href="https://www.facebook.com/p/Padelparklb-61563260992836/" />,
    '333:567': () => <SocialCard key="x" cx={1146} cy={1132.5} img="/assets/social-3.png" label="X" rotate={-0.8} onClick={() => onAction('#social:X')} />,
    // "Review us": background words sit behind the heading and stay inside the section; they follow the form tab
    '337:731': (n2, ox, oy) => (
      <div key="reviewbg">
        <Node n={n2} ox={ox} oy={oy} />
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 2112, width: 1440, height: 693, overflow: 'hidden', pointerEvents: 'none' }}>
          {['373:606', '375:541'].map((id) => {
            const w = data.c.find((c) => c.i === id)
            return <Text key={id} n={{ ...w, sg: [{ ...w.sg[0], s: court ? 'PADELPARK' : 'ASHLOUNGE' }] }} ox={0} oy={2112} />
          })}
        </div>
      </div>
    ),
    '373:606': () => null,
    '375:541': () => null,
    '373:605': (n2) => (
      <img key={court ? 'pic-court' : 'pic-ash'} src={court ? photoUrl('395-580') : asset('373:605')} alt="" draggable={false}
        style={{ position: 'absolute', left: n2.b[0], top: n2.b[1], width: n2.b[2], height: n2.b[3], objectFit: 'contain', objectPosition: 'bottom', animation: 'pp-fade .4s ease' }} />
    ),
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
    reviewform: () => <ReviewForm key="form" place={formTab} onSubmit={onReview} />,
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
