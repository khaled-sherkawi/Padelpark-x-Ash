// "View More": the event's details in the green summary card, over the page, with Register
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { isRegistered, spotsLeft, spotsText } from '../../services/eventService.js'
import IconButton from '../ui/IconButton.jsx'
import { CloseIcon } from '../ui/Icons.jsx'
import Modal from '../ui/Modal.jsx'
import EventSummary from './EventSummary.jsx'
import styles from './EventDetailsDialog.module.css'

export default function EventDetailsDialog({ event, onClose }) {
  const navigate = useNavigate()
  const { user } = useAuth()
  if (!event) return null
  const registered = isRegistered(event.id, user?.email)
  const soldOut = spotsLeft(event) === 0

  return (
    <Modal open label={event.title} onClose={onClose} width={444}>
      <div className={styles.dialog}>
        <div className={styles.scroll}>
        <EventSummary event={event} className={styles.summary}>
          <p className={styles.description}>{event.description}</p>
          <div className={styles.footer}>
            <span className={styles.price}>{event.priceLabel}<span className={styles.spots}>{spotsText(event)}</span></span>
            <button type="button" className={`${styles.register} ${registered ? styles.done : ''}`} disabled={soldOut && !registered}
              onClick={() => navigate(`/events/${event.id}/register`)}>
              {registered ? 'Registered ✓' : soldOut ? 'Sold out' : 'Register'}
            </button>
          </div>
        </EventSummary>
        </div>
        <IconButton label="Close" variant="white" size={42} className={styles.close} onClick={onClose}><CloseIcon /></IconButton>
      </div>
    </Modal>
  )
}
