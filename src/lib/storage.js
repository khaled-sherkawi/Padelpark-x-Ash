// Browser storage with JSON and safe fallbacks (storage can be full or blocked in private mode)
export function readJSON(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
export function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage unavailable */ }
}
export function removeKey(key) {
  try { localStorage.removeItem(key) } catch { /* storage unavailable */ }
}
