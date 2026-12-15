// Event registration (Figma "Event Registration"): hero, the form and the event's green summary with the price.
// Pay via Visa opens the Visa form first; then the "Confirmed" screen shows and the page goes back to Events.
import { useCallback, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import VisaForm from '../components/checkout/VisaForm.jsx'
import ConfirmedOverlay from '../components/events/ConfirmedOverlay.jsx'
import EventSummary, { InfoRow, summaryStyles } from '../components/events/EventSummary.jsx'
import RegistrationForm, { validate } from '../components/events/RegistrationForm.jsx'
import PageLayout from '../components/layout/PageLayout.jsx'
import Modal from '../components/ui/Modal.jsx'
import { eventById } from '../data/events.js'
import { useAuth } from '../hooks/useAuth.js'
import { isRegistered, saveRegistration, spotsLeft } from '../services/eventService.js'
import { addPoints, getPoints, TIER_DISCOUNT, tierFor } from '../services/loyaltyService.js'
import { imageUrl } from '../utils/images.js'
import styles from './EventRegistrationPage.module.css'

const money = (value) => `$${value.toFixed(2)}`

export default function EventRegistrationPage() {
  const { eventId } = useParams()
  const event = eventById(eventId)
  const navigate = useNavigate()
  const { user, refresh } = useAuth()
  const [form, setForm] = useState(() => ({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '', birth: '',
    level: event?.level?.startsWith('Beginner') ? 'Beginner' : 'Intermediate',
    partnerName: '', partnerPhone: '', teamName: '', shirt: '', findPartner: false, payment: 'visa', agree: true,
  }))
  const [submitted, setSubmitted] = useState(false)
  const [payingByVisa, setPayingByVisa] = useState(false)
  const [confirmed, setConfirmed] = useState(null)

  const tier = user ? tierFor(getPoints(user.email)) : null
  const price = useMemo(() => {
    if (!event) return null
    const discount = tier ? Math.round(event.price * TIER_DISCOUNT[tier] * 100) / 100 : 0
    return { entry: event.price, discount, total: event.price - discount, points: Math.max(10, event.price) }
  }, [event, tier])

  const done = useCallback(() => navigate('/events'), [navigate])

  if (!event) return <Navigate to="/events" replace />

  const left = spotsLeft(event)
  const already = isRegistered(event.id, user?.email)
  const errors = { ...validate(form, event), ...(submitted ? { _submitted: true } : {}) }

  function finish(cardLast4) {
    const team = event.unit === 'team'
    const registration = saveRegistration({
      eventId: event.id, name: form.name.trim(), email: form.email.trim(), phone: form.phone, birth: form.birth, level: form.level,
      team, partnerName: team && !form.findPartner ? form.partnerName.trim() : '', partnerPhone: team && !form.findPartner ? form.partnerPhone : '',
      teamName: team ? form.teamName.trim() : '', findPartner: team && form.findPartner, shirt: form.shirt,
      payment: event.price > 0 ? form.payment : 'free', cardLast4: cardLast4 || '', total: price.total,
      points: user ? price.points : 0,
    })
    if (user) { addPoints(user.email, price.points); refresh() }
    setPayingByVisa(false)
    setConfirmed(registration)
  }

  function submit() {
    setSubmitted(true)
    const found = validate(form, event)
    const first = ['name', 'email', 'phone', 'birth', 'partnerName', 'partnerPhone', 'teamName', 'shirt'].find((key) => found[key])
    if (first) { document.getElementById(`reg-${first}`)?.focus({ preventScroll: true }); document.getElementById(`reg-${first}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return }
    if (found.agree) return
    if (event.price > 0 && form.payment === 'visa') setPayingByVisa(true)
    else finish()
  }

  const team = event.unit === 'team'
  const totalText = event.price > 0 ? money(price.total) : event.donation ? 'DONATION' : 'FREE'

  return (
    <PageLayout>
      <section className={styles.hero} style={{ '--hero-photo': `url(${imageUrl(event.image)})` }}>
        <div className={styles.heroContent}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/events">Events</Link><span>/</span><span>{event.title}</span><span>/</span><span aria-current="page">Register</span>
          </nav>
          <h1 className={styles.title}>Register now</h1>
          <img className={styles.script} src={imageUrl('events/script-save-your-spot.png')} alt="Save your spot" />
          <p className={styles.copy}>
            {team ? 'Fill in your details, add your partner and choose how to pay. You will get a confirmation by SMS and email.'
              : event.price > 0 ? 'Fill in your details and choose how to pay. You will get a confirmation by SMS and email.'
                : 'Fill in your details to save your spot. You will get a confirmation by SMS and email.'}
          </p>
        </div>
        <img className={styles.wave} src={imageUrl('events/wave-cream.svg')} alt="" />
      </section>

      <section className={styles.body}>
        <div className={styles.layout}>
          <RegistrationForm event={event} form={form} setForm={setForm} errors={errors} onSubmit={submit}
            submitDisabled={left === 0 || already}
            submitLabel={already ? 'You’re already registered ✓' : left === 0 ? 'Sold out' : event.price > 0 && form.payment === 'visa' ? 'Confirm Registration' : 'Confirm Registration'} />

          <aside className={styles.side}>
            <EventSummary event={event}>
              <hr className={summaryStyles.rule} />
              {event.price > 0 ? (
                <>
                  <InfoRow label={team ? 'Team entry' : 'Entry'} value={money(price.entry)} />
                  {tier && <InfoRow label={`Loyalty discount (${tier} ${TIER_DISCOUNT[tier] * 100}%)`} value={`– ${money(price.discount)}`} />}
                </>
              ) : (
                <InfoRow label="Entry" value={event.priceLabel} />
              )}
              <div className={summaryStyles.total}>
                <span className={summaryStyles.totalLabel}>Total</span>
                <span className={summaryStyles.totalValue}>{totalText}</span>
              </div>
              <p className={summaryStyles.points}>
                {user ? `+${price.points} loyalty points with this registration` : <>Log in to earn +{price.points} loyalty points and a member discount</>}
              </p>
            </EventSummary>
            <p className={`${styles.spots} ${left === 0 ? styles.soldOut : ''}`}>
              <span className={styles.spotsDot} />
              {left === 0 ? 'Sold out' : `Only ${left} ${team ? 'team ' : ''}${left === 1 ? 'spot' : 'spots'} left`}
            </p>
          </aside>
        </div>
      </section>

      <Modal open={payingByVisa} label="Pay via Visa" onClose={() => setPayingByVisa(false)}>
        <VisaForm total={price.total.toFixed(2)} onBack={() => setPayingByVisa(false)} onPaid={finish} />
      </Modal>
      {confirmed && <ConfirmedOverlay registration={confirmed} event={event} onDone={done} />}
    </PageLayout>
  )
}
