// The signed-in member, shared by every page. Member data (points, stamps, bookings, plan) is read through
// services; `dataVersion` changes whenever any of it changes so components read it again.
import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import * as accounts from '../services/accountService.js'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(accounts.getSession)
  const [dataVersion, setDataVersion] = useState(0)

  const refresh = useCallback(() => {
    setSession(accounts.getSession())
    setDataVersion((v) => v + 1)
  }, [])

  // keep tabs in sync (signing in or out in another tab)
  useEffect(() => {
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [refresh])

  const value = useMemo(() => {
    const user = accounts.getProfile(session)
    const run = (action) => (...args) => { const result = action(...args); refresh(); return result }
    return {
      user,
      dataVersion,
      refresh,
      signUp: run(accounts.signUp),
      signIn: run(accounts.signIn),
      signOut: run(accounts.signOut),
      updateProfile: run((changes) => accounts.updateProfile(session, changes)),
      changePassword: (current, next) => accounts.changePassword(session, current, next),
    }
    // dataVersion is listed so the profile (photo, phone) is read again after changes
  }, [session, dataVersion, refresh]) // eslint-disable-line react-hooks/exhaustive-deps

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
