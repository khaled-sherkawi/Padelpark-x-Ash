// Visa card checks for the demo checkout. Each returns an error message, or '' when the value is fine.
const digits = (v) => v.replace(/\D/g, '')

export const luhn = (num) => {
  let sum = 0; let alt = false
  for (let i = num.length - 1; i >= 0; i--) { let n = Number(num[i]); if (alt) { n *= 2; if (n > 9) n -= 9 } sum += n; alt = !alt }
  return sum % 10 === 0
}

export const CARD_CHECKS = {
  name: (v) => {
    const t = v.trim()
    if (!t) return 'Enter the name as it appears on the card'
    if (/[^a-zA-ZÀ-ɏ؀-ۿ' .-]/.test(t)) return 'The name can only contain letters'
    if (t.split(/\s+/).length < 2) return 'Enter the first and last name on the card'
    return ''
  },
  num: (v) => {
    const d = digits(v)
    if (!d) return 'Enter your card number'
    if (d[0] !== '4') return 'Only Visa cards are accepted (they start with 4)'
    if (d.length !== 16) return `A Visa number has 16 digits (you entered ${d.length})`
    if (!luhn(d)) return 'This card number is not valid. Check it for typos'
    return ''
  },
  exp: (v) => {
    if (!v) return 'Enter the expiry date'
    const m = /^(\d{2})\/(\d{2})$/.exec(v)
    if (!m) return 'Use the format MM/YY, for example 08/28'
    const mm = Number(m[1]); const yy = 2000 + Number(m[2])
    if (mm < 1 || mm > 12) return 'Month must be 01 to 12'
    const now = new Date()
    if (yy < now.getFullYear() || (yy === now.getFullYear() && mm < now.getMonth() + 1)) return 'This card has expired'
    if (yy > now.getFullYear() + 20) return 'Check the expiry year'
    return ''
  },
  cvc: (v) => (!v ? 'Enter the security code' : v.length !== 3 ? 'Use the 3 digits on the back' : ''),
}

// keeps what the user types in the right shape while typing
export const CARD_FORMAT = {
  name: (v) => v.replace(/\s{2,}/g, ' '),
  num: (v) => digits(v).slice(0, 16).replace(/(.{4})/g, '$1 ').trim(),
  exp: (v) => digits(v).slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2'),
  cvc: (v) => digits(v).slice(0, 3),
}
