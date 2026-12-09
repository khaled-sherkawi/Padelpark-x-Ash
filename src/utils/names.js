// "Yasmine El Hariri" -> "Yasmine H." (how reviewers are shown)
export function shortName(fullName) {
  const parts = fullName.trim().split(/\s+/)
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.` : parts[0]
}

// "Yasmine El Hariri" -> "YH"
export function initials(fullName) {
  const parts = (fullName || '?').trim().split(/\s+/)
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase()
}

export const firstName = (fullName) => (fullName || '').trim().split(/\s+/)[0]
