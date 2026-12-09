// The signed-in member's points, stamps, bookings and plan, kept fresh when any of them change
import { useMemo } from 'react'
import { useAuth } from './useAuth.js'
import { getBookings, getPoints, getStamps } from '../services/loyaltyService.js'
import { getPlan } from '../services/membershipService.js'

export function useMemberStats() {
  const { user, dataVersion } = useAuth()
  const email = user?.email
  return useMemo(() => ({
    points: getPoints(email),
    stamps: getStamps(email),
    bookings: getBookings(email),
    plan: getPlan(email),
  }), [email, dataVersion]) // eslint-disable-line react-hooks/exhaustive-deps
}
