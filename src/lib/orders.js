// Drinks orders: prices, totals and the order summary used by the checkout and the receipt.
// Prices are numbers: under 1000 means dollars (homepage cups), 1000 and up means Lebanese pounds (menu).

export const fmtPrice = (p) => (p >= 1000 ? `${p.toLocaleString('en-US')} LBP` : `$${p}`)

// "$10", "800,000 LBP" or "$10 + 800,000 LBP"
export function cartTotal(items) {
  const usd = items.filter((i) => i.price < 1000).reduce((s, i) => s + i.price * i.qty, 0)
  const lbp = items.filter((i) => i.price >= 1000).reduce((s, i) => s + i.price * i.qty, 0)
  return [usd && fmtPrice(usd), lbp && fmtPrice(lbp)].filter(Boolean).join(' + ') || '$0'
}

export const orderSummary = (items, no, at) => ({
  title: 'Your drinks',
  receiptTitle: 'ORDER RECEIPT',
  no,
  at,
  rows: [['Drinks', String(items.reduce((s, i) => s + i.qty, 0))], ['Pick up', 'Ash Lounge counter'], ['Payment', 'At the counter']],
  total: cartTotal(items),
  note: 'Show this receipt at the Ash Lounge counter and pay when you pick up.',
})
