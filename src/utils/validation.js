// Form checks. Each card check returns an error message, or '' when the value is fine.
export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '')

const digitsOnly = (value) => value.replace(/\D/g, '')

// Luhn checksum used by every card number
function passesLuhn(number) {
  let sum = 0
  let double = false
  for (let i = number.length - 1; i >= 0; i--) {
    let n = Number(number[i])
    if (double) { n *= 2; if (n > 9) n -= 9 }
    sum += n
    double = !double
  }
  return sum % 10 === 0
}

export const cardChecks = {
  name(value) {
    const name = value.trim()
    if (!name) return 'Enter the name as it appears on the card'
    if (/[^a-zA-ZÀ-ɏ؀-ۿ' .-]/.test(name)) return 'The name can only contain letters'
    if (name.split(/\s+/).length < 2) return 'Enter the first and last name on the card'
    return ''
  },
  number(value) {
    const number = digitsOnly(value)
    if (!number) return 'Enter your card number'
    if (number[0] !== '4') return 'Only Visa cards are accepted (they start with 4)'
    if (number.length !== 16) return `A Visa number has 16 digits (you entered ${number.length})`
    if (!passesLuhn(number)) return 'This card number is not valid. Check it for typos'
    return ''
  },
  expiry(value) {
    if (!value) return 'Enter the expiry date'
    const match = /^(\d{2})\/(\d{2})$/.exec(value)
    if (!match) return 'Use the format MM/YY, for example 08/28'
    const month = Number(match[1])
    const year = 2000 + Number(match[2])
    if (month < 1 || month > 12) return 'Month must be 01 to 12'
    const now = new Date()
    if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) return 'This card has expired'
    if (year > now.getFullYear() + 20) return 'Check the expiry year'
    return ''
  },
  cvc: (value) => (!value ? 'Enter the security code' : value.length !== 3 ? 'Use the 3 digits on the back' : ''),
}

// Keeps what the user types in the right shape while typing
export const cardFormat = {
  name: (value) => value.replace(/\s{2,}/g, ' '),
  number: (value) => digitsOnly(value).slice(0, 16).replace(/(.{4})/g, '$1 ').trim(),
  expiry: (value) => digitsOnly(value).slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2'),
  cvc: (value) => digitsOnly(value).slice(0, 3),
}
