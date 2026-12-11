// Everything the Court Booking page keeps track of:
// step 1 choose a court -> step 2 booking details -> step 3 payment -> summary -> confirmed
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { COURTS, DURATIONS, START_TIMES } from '../data/courts.js'
import { bookingSummary } from '../services/bookingService.js'
import { freeStartTimes, reserveSlot } from '../services/courtService.js'
import { recordBooking } from '../services/loyaltyService.js'
import { nextReceiptNumber } from '../services/receiptService.js'
import { upcomingDays } from '../utils/dates.js'
import { useAuth } from './useAuth.js'
import { useToast } from './useToast.js'

const scrollToSoon = (id) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 380)

export function useCourtBooking() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const { user, refresh } = useAuth()
  const days = useMemo(() => upcomingDays(), [])

  // the homepage booking bar can send a date, time and number of players
  const [date, setDate] = useState(() => (days.find((day) => day.iso === params.get('date')) || days[0]).iso)
  const [time, setTime] = useState(() => (START_TIMES.includes(params.get('time')) ? params.get('time') : '9:30 AM'))
  const [players, setPlayers] = useState(() => Number(params.get('players')) || 4)
  const [duration, setDuration] = useState('1')
  const [courtId, setCourtId] = useState(null)
  const [atCheckout, setAtCheckout] = useState(false)
  const [dialog, setDialog] = useState(null) // 'visa' | 'summary'
  const [draft, setDraft] = useState(null) // the booking shown in the summary, with its receipt number

  useEffect(() => {
    if (params.get('date')) showToast('Your date, time and players are filled in. Choose a court to continue')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const court = courtId ? COURTS[courtId] : null
  // fully booked days are not offered for the chosen court and duration
  const openDays = court ? days.filter((item) => freeStartTimes(courtId, item.iso, duration).length) : days
  const step = !court ? 1 : atCheckout ? 3 : 2
  const freeTimes = court ? freeStartTimes(courtId, date, duration) : []
  const total = court ? (duration === 'day' ? court.pricePerDay : court.pricePerHour * Number(duration)) : 0
  const day = days.find((item) => item.iso === date)
  const startTime = duration === 'day' ? '8:00 AM' : time

  // keep the date and start time valid: booked and past times are not offered
  useEffect(() => {
    if (openDays.length && !openDays.some((item) => item.iso === date)) setDate(openDays[0].iso)
  }, [courtId, duration]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (freeTimes.length && !freeTimes.includes(time)) setTime(freeTimes[0])
  }, [courtId, date, duration]) // eslint-disable-line react-hooks/exhaustive-deps

  function chooseCourt(id) {
    setCourtId(id)
    scrollToSoon('booking-details')
  }

  function goToCheckout() {
    if (!freeTimes.length) {
      showToast('That day is fully booked for this duration. Pick another date or a shorter time')
      return
    }
    setAtCheckout(true)
    scrollToSoon('checkout')
  }

  function openSummary(payment, cardLast4 = '') {
    setDraft({
      receiptNumber: nextReceiptNumber('PP'),
      court: court.name,
      courtId,
      date,
      dateLabel: day.long,
      time: startTime,
      duration,
      durationLabel: DURATIONS.find((item) => item.value === duration).label,
      players,
      total,
      payment,
      cardLast4,
      createdAt: Date.now(),
    })
    setDialog('summary')
  }

  function confirm() {
    reserveSlot({ court: draft.courtId, date: draft.date, time: draft.time, duration: draft.duration })
    if (user) { recordBooking(user.email, draft); refresh() }
    setDialog(null)
    setCourtId(null)
    setAtCheckout(false)
    showToast(`Booked! ${draft.court}, ${draft.dateLabel} at ${draft.time}. ${draft.payment === 'door' ? `Pay $${draft.total} at the door.` : `Visa •••• ${draft.cardLast4}.`}`)
    if (user) setTimeout(() => navigate('/profile#bookings'), 900)
    else setTimeout(() => showToast('Log in next time to collect stamps and keep your booking history'), 2600)
  }

  return {
    step, court, courtId, days: openDays, date, time, duration, players, freeTimes, total,
    setDate, setTime, setDuration, setPlayers, chooseCourt, goToCheckout,
    dialog, summary: draft && bookingSummary(draft),
    payByVisa: () => setDialog('visa'),
    payAtDoor: () => openSummary('door'),
    visaPaid: (last4) => openSummary('visa', last4),
    backFromSummary: () => setDialog(draft?.payment === 'visa' ? 'visa' : null),
    closeDialog: () => setDialog(null),
    confirm,
  }
}
