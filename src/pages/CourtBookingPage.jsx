// Court Booking: choose a court, fill in the details, pay, check the summary, confirm
import BookingHero from '../components/booking/BookingHero.jsx'
import CourtChoice from '../components/booking/CourtChoice.jsx'
import SummaryDialog from '../components/checkout/SummaryDialog.jsx'
import VisaForm from '../components/checkout/VisaForm.jsx'
import PageLayout from '../components/layout/PageLayout.jsx'
import Modal from '../components/ui/Modal.jsx'
import { useCourtBooking } from '../hooks/useCourtBooking.js'

export default function CourtBookingPage() {
  const booking = useCourtBooking()
  return (
    <PageLayout>
      <BookingHero />
      <CourtChoice booking={booking} />

      <Modal open={booking.dialog === 'visa'} label="Pay via Visa" onClose={booking.closeDialog}>
        <VisaForm total={booking.total} onBack={booking.closeDialog} onPaid={booking.visaPaid} />
      </Modal>
      <SummaryDialog open={booking.dialog === 'summary'} summary={booking.summary} intro="Check your booking before confirming."
        onClose={booking.closeDialog} onBack={booking.backFromSummary} onConfirm={booking.confirm} confirmLabel="Confirm booking" />
    </PageLayout>
  )
}
