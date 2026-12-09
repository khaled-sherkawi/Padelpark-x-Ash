// Accounts, sign in and profile details. Accounts live in this browser only for now.
import { readJSON, writeJSON, removeKey } from './storage.js'

const USERS = 'pp-users'
const SESSION = 'pp-session'

const loadUsers = () => readJSON(USERS, {})
const saveUsers = (users) => writeJSON(USERS, users)

export const getSession = () => readJSON(SESSION, null)

export function signUp({ name, email, password }) {
  const users = loadUsers()
  const key = email.toLowerCase()
  if (users[key]) return 'An account with this email already exists.'
  users[key] = { name, password, phone: '', photo: '' }
  saveUsers(users)
  writeJSON(SESSION, { name, email: key })
  return ''
}

export function signIn(email, password) {
  const key = email.toLowerCase()
  const user = loadUsers()[key]
  if (!user || user.password !== password) return 'Email or password is incorrect.'
  writeJSON(SESSION, { name: user.name, email: key })
  return ''
}

export const signOut = () => removeKey(SESSION)

export function getProfile(session) {
  if (!session) return null
  const user = loadUsers()[session.email] || {}
  return { name: session.name, email: session.email, phone: user.phone || '', photo: user.photo || '' }
}

export function updateProfile(session, changes) {
  const users = loadUsers()
  users[session.email] = { ...users[session.email], ...changes }
  saveUsers(users)
  if (changes.name) writeJSON(SESSION, { ...session, name: changes.name })
}

export function changePassword(session, current, next) {
  const users = loadUsers()
  const me = users[session.email]
  if (!me || me.password !== current) return 'Your current password is incorrect.'
  if (next.length < 6) return 'New password must be at least 6 characters.'
  me.password = next
  saveUsers(users)
  return ''
}

// No mail server yet: returns the message a real reset flow would show
export const requestPasswordReset = (email) => `We sent a password reset link to ${email}. Check your inbox`
