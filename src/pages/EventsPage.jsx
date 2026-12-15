// Events: hero with the next event, upcoming events by month, the month calendar, past events and "Host With Us"
import { useState } from 'react'
import EventDetailsDialog from '../components/events/EventDetailsDialog.jsx'
import EventsCalendar from '../components/events/EventsCalendar.jsx'
import EventsHero from '../components/events/EventsHero.jsx'
import HostCta from '../components/events/HostCta.jsx'
import PastEvents from '../components/events/PastEvents.jsx'
import UpcomingEvents from '../components/events/UpcomingEvents.jsx'
import PageLayout from '../components/layout/PageLayout.jsx'

export default function EventsPage() {
  const [openEvent, setOpenEvent] = useState(null)
  return (
    <PageLayout>
      <EventsHero />
      <UpcomingEvents onViewMore={setOpenEvent} />
      <EventsCalendar onOpenEvent={setOpenEvent} />
      <PastEvents />
      <HostCta />
      <EventDetailsDialog event={openEvent} onClose={() => setOpenEvent(null)} />
    </PageLayout>
  )
}
