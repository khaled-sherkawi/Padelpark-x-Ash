// Membership plans (Membership page and Profile)
export const PLANS = [
  {
    name: 'Social Member',
    tagline: 'For the social players.',
    monthly: 19,
    yearly: 199,
    yearlySaving: 'save 17%',
    perks: ['For the social players.', 'Community Access', 'Member-only Invitations', 'Ash Lounge offers (10% off)', 'Birthday Surprise'],
  },
  {
    name: 'Player Member',
    tagline: 'For the regular players.',
    monthly: 39,
    yearly: 399,
    yearlySaving: 'save 15%',
    popular: true,
    perks: ['All social benefits', 'Priority court booking', 'Special courts rates (15% off)', 'Monthly Ash Lounge drink (free drink)', 'Tournament access'],
  },
  {
    name: 'Elite Member',
    tagline: 'For the ultimate experience',
    monthly: 69,
    yearly: 699,
    yearlySaving: 'save 15%',
    perks: ['All player benefits', 'Premium booking privileges', 'Guest passes (2 per month)', 'VIP event invitations', 'Exclusive club merchandise ( welcome kit)'],
  },
]

export const findPlan = (name) => PLANS.find((plan) => plan.name === name)
