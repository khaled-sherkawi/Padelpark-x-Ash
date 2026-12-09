// Browser storage with JSON and safe fallbacks (storage can be full or blocked in private mode).
// Every other service saves through these three functions, so moving to a real API later only touches services/.

export function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: the app keeps working for this visit */
  }
}

export function removeKey(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    /* storage unavailable */
  }
}

// Data that belongs to the signed-in member is saved under "<key>:<email>"
export const memberKey = (key, email) => `${key}:${email}`
