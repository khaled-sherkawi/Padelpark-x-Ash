// Prices are numbers: under 1000 means dollars (homepage cups), 1000 and up means Lebanese pounds (menu)
export const formatPrice = (price) => (price >= 1000 ? `${price.toLocaleString('en-US')} LBP` : `$${price}`)

// "$10", "800,000 LBP" or "$10 + 800,000 LBP"
export function formatTotal(items) {
  const sum = (list) => list.reduce((total, item) => total + item.price * item.qty, 0)
  const dollars = sum(items.filter((item) => item.price < 1000))
  const pounds = sum(items.filter((item) => item.price >= 1000))
  return [dollars && formatPrice(dollars), pounds && formatPrice(pounds)].filter(Boolean).join(' + ') || '$0'
}
