import { useNavigate } from 'react-router-dom'
import data from '../data/membership.json'
import { Frame } from '../Frame.jsx'
import { Nav, Footer, MAIN_NAV } from '../Chrome.jsx'
import Accordion from '../Accordion.jsx'
import { useCart } from '../cart.jsx'
import { getSession, joinPlan, TIERS } from '../account.js'

// FAQ questions are from the design; the answers are written from the plan details on this page
const FAQ = [
  { y: 2360, q: 'What’s included in the membership?', a: 'Every plan includes community access, member-only invitations and Ash Lounge offers. Player adds priority court booking, 15% off courts, a free monthly Ash drink and tournament access. Elite adds premium booking, 2 guest passes a month, VIP events and a welcome kit.' },
  { y: 2431.1, q: 'Can I upgrade or downgrade my plan?', a: 'Yes. Switch plans anytime from your Profile under Manage Subscription. The new price starts on your next billing date.' },
  { y: 2500.5, q: 'Is there a minimum commitment?', a: 'No. Monthly plans can be cancelled anytime. Yearly plans are paid once and save up to 17%.' },
  { y: 2569.9, q: 'Can I bring a guest?', a: 'Elite members get 2 guest passes every month. On the other plans, guests are welcome at the regular court rate.' },
]

export default function Membership() {
  const nav = useNavigate()
  const { toast } = useCart()
  const onAction = (lk) => {
    if (lk === '#plans') return document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (lk.startsWith('#join:')) {
      const tier = lk.slice(6)
      if (!getSession()) { toast('Create an account first to join the club'); return nav('/signup') }
      joinPlan(tier, 'month')
      toast(`Welcome to the club! You’re now a ${tier} ($${TIERS[tier].month}/month)`)
      nav('/profile')
    }
  }
  const custom = {
    nav: () => <Nav key="nav" {...MAIN_NAV} active="HOME" />,
    footer: (n) => <Footer key="footer" top={n.b[1]} mark="membership" />,
    faq: () => <Accordion key="faq" x={615} items={FAQ} />,
  }
  return (
    <Frame data={data} custom={custom} onAction={onAction}>
      <span id="plans" style={{ position: 'absolute', top: 1118, left: 0, width: 1, height: 1 }} />
      <span id="faq" style={{ position: 'absolute', top: 2290, left: 0, width: 1, height: 1 }} />
    </Frame>
  )
}
