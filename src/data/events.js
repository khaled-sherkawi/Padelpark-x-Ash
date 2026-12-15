// Events: the homepage list, the Events page (upcoming cards, calendar, "this month") and event registration.
// Texts and numbers come from the Figma Events page. Months the page can show are listed in EVENT_MONTHS.

// Upcoming events (homepage "Events at our park")
export const UPCOMING_EVENTS = [
  { id: 'padel-park-cup', day: '10', month: 'Oct.', title: 'The Padel Park Cup' },
  { id: 'connection-on-court', day: '18', month: 'Oct.', title: 'Connection On Court' },
  { id: 'play-for-a-purpose', day: '21', month: 'Oct.', title: 'Play For a Purpose' },
]

// Calendar colours per kind of event (chip, light cell tint, dot, big number in "This month")
const KINDS = {
  social: { label: 'Social', chip: '#83be42', chipText: '#014d3c', dot: '#83be42', number: '#83be42' },
  tournament: { label: 'Tournament', chip: '#014d3c', chipText: '#aed138', dot: '#014d3c', number: '#aed138' },
  ash: { label: 'Ash Lounge', chip: '#c98a4b', chipText: '#ffffff', dot: '#c98a4b', number: '#c98a4b' },
  clinic: { label: 'Clinic', chip: '#cfe3d8', chipText: '#014d3c', dot: '#83be42', number: '#cfe3d8' },
}
export const EVENT_KINDS = KINDS

// legend under "This month" (dot colours from the design)
export const LEGEND = [
  { label: 'Social', color: '#aed138' },
  { label: 'Tournament', color: '#ffffff' },
  { label: 'Ash Lounge', color: '#c98a4b' },
  { label: 'Clinic', color: '#cfe3d8' },
]

export const EVENT_LOCATION = 'Padel Park × Ash, Lebanon'

// price: number in dollars (0 = free). unit: who pays it ("team" events are doubles with a partner).
// capacity/taken: spots (or teams) in total and already booked before this browser's registrations.
export const EVENTS = [
  {
    id: 'connection-on-court', date: '2026-12-17', kind: 'social', category: 'SOCIAL',
    title: 'Connection On Court', time: '7:00 PM', endTime: '11:00 PM', level: 'All levels',
    priceLabel: 'Free for members', price: 0, unit: 'player', capacity: 24, taken: 18,
    image: 'events/kids-celebrating.jpg', chipLabel: 'Connection',
    description: 'Mixed doubles rotations, a DJ on the terrace and a free Ash iced latte for every player.',
    format: 'Mixed doubles rotations · All levels',
    included: ['Mixed doubles rotations', 'DJ on the terrace', 'Free Ash iced latte for every player'],
  },
  {
    id: 'padel-park-winter-cup', date: '2026-12-20', kind: 'tournament', category: 'TOURNAMENT',
    title: 'Padel Park Winter Cup', time: '10:00 AM', endTime: '10:00 PM', level: 'Intermediate +',
    priceLabel: '$40 / team', price: 40, unit: 'team', capacity: 16, taken: 12,
    image: 'events/winter-cup.jpg', imagePosition: 'center 1%', chipLabel: 'Winter Cup', kit: true,
    description: 'Our biggest doubles tournament of the winter: group stage, knockouts and a trophy night at Ash.',
    format: 'Doubles · Intermediate +',
    included: ['Group stage + knockout matches', 'Welcome kit & tournament shirt', '1 free Ash drink per player', 'Trophies and Ash credit for the winners'],
  },
  {
    id: 'christmas-eve-padel-cocoa', date: '2026-12-24', kind: 'ash', category: 'ASH LOUNGE',
    title: 'Christmas Eve Padel & Cocoa', time: '5:00 PM', endTime: '9:00 PM', level: 'All levels',
    priceLabel: '$15 incl. hot drink', price: 15, unit: 'player', capacity: 48, taken: 36,
    image: 'events/rackets-circle.jpg', chipLabel: 'Xmas Padel',
    description: 'Friendly games under the lights, then hot cocoa and Christmas treats at Ash Lounge.',
    format: 'Social games · All levels',
    included: ['Friendly games under the lights', '1 hot drink at Ash Lounge', 'Christmas treats on the terrace'],
  },
  {
    id: 'beginner-clinic', date: '2026-12-27', kind: 'clinic', category: 'CLINIC',
    title: 'Beginner Clinic with Coach', listTitle: 'Beginner Clinic', time: '9:00 AM', endTime: '11:00 AM', level: 'Beginners',
    priceLabel: '$20 / player', price: 20, unit: 'player', capacity: 32, taken: 24,
    image: 'events/racket-tap.jpg', chipLabel: 'Clinic',
    description: 'Two hours with our coach: grip, serve, volleys and the basics of playing off the glass.',
    format: 'Coached clinic · Beginners',
    included: ['2 hours with our coach', 'Rackets and balls provided', '1 free Ash drink after the clinic'],
  },
  {
    id: 'new-year-neon-padel-party', date: '2026-12-31', kind: 'social', category: 'SOCIAL',
    title: 'New Year Neon Padel Party', listTitle: 'New Year Neon Party', time: '9:00 PM', endTime: '1:00 AM', level: 'All levels',
    priceLabel: '$25 incl. mocktail', price: 25, unit: 'player', capacity: 40, taken: 30, spotsLabel: 'Almost full',
    image: 'events/past-sunset-courts.jpg', chipLabel: 'NYE Party',
    chip: { chip: '#aed138', chipText: '#014d3c' },
    description: 'Glow paint, neon balls and a countdown on court. Mocktails at Ash Lounge until 1 AM.',
    format: 'Social games · All levels',
    included: ['Neon games on court', '1 mocktail at Ash Lounge', 'Midnight countdown on the terrace'],
  },
  {
    id: 'play-for-a-purpose', date: '2027-01-10', kind: 'social', category: 'CHARITY',
    title: 'Play for a Purpose', time: '4:00 PM', endTime: '8:00 PM', level: 'All levels',
    priceLabel: 'Donation-based', price: 0, donation: true, unit: 'player', capacity: 80, taken: 60,
    image: 'events/handshake.jpg', chipLabel: 'Purpose',
    description: 'Every donation goes to a local cause. Play friendly matches and meet the community.',
    format: 'Charity games · All levels',
    included: ['Friendly charity matches', 'Every donation goes to a local cause', 'Community gathering at Ash Lounge'],
  },
  {
    id: 'new-year-kickoff-mixer', date: '2027-01-09', kind: 'social', category: 'SOCIAL',
    title: 'New Year Kickoff Mixer', time: '6:00 PM', endTime: '10:00 PM', level: 'All levels',
    priceLabel: '$15 incl. Ash drink', price: 15, unit: 'player', capacity: 64, taken: 48,
    image: 'events/kids-celebrating.jpg', chipLabel: 'Kickoff',
    description: 'Start 2027 on court: rotating partners, music and an Ash drink for every player.',
    format: 'Mixer · All levels',
    included: ['Rotating partners all night', '1 Ash drink per player', 'Music on the terrace'],
  },
  {
    id: 'ladies-padel-morning', date: '2027-01-16', kind: 'clinic', category: 'CLINIC',
    title: 'Ladies Padel Morning', time: '10:00 AM', endTime: '12:00 PM', level: 'Beginner – Intermediate',
    priceLabel: '$20 incl. coffee', price: 20, unit: 'player', capacity: 40, taken: 30,
    image: 'events/racket-tap.jpg', chipLabel: 'Ladies',
    description: 'A relaxed morning clinic for women of every level, followed by coffee at Ash Lounge.',
    format: 'Coached clinic · Beginner – Intermediate',
    included: ['Coached drills and games', '1 coffee at Ash Lounge', 'Rackets available to borrow'],
  },
  {
    id: 'ash-winter-league-round-1', date: '2027-01-24', kind: 'tournament', category: 'TOURNAMENT',
    title: 'Ash Winter League – Round 1', time: '11:00 AM', endTime: '6:00 PM', level: 'Intermediate +',
    priceLabel: '$50 / team', price: 50, unit: 'team', capacity: 24, taken: 18, kit: true,
    image: 'events/tournament-winners.jpg', chipLabel: 'League',
    description: 'The first round of the Ash Winter League. Points carry over to every round until March.',
    format: 'Doubles · Intermediate +',
    included: ['Round-robin league matches', 'Welcome kit & league shirt', '1 free Ash drink per player', 'League points for the season ranking'],
  },
]

// The months the "Upcoming events" switcher shows, with their headings.
// cards = the first cards; more = the extra cards "Load More Events" adds.
export const EVENT_MONTHS = [
  {
    key: '2026-12', label: 'December 2026', title: 'Upcoming Events', script: 'events/script-dont-miss-out.png', scriptAlt: 'Don’t miss out!',
    cards: ['connection-on-court', 'padel-park-winter-cup', 'christmas-eve-padel-cocoa'],
    more: ['beginner-clinic', 'new-year-neon-padel-party', 'play-for-a-purpose'],
  },
  {
    key: '2027-01', label: 'January 2027', title: 'January Events', script: 'events/script-new-year-new-games.png', scriptAlt: 'New year, new games',
    subtitle: 'Kick off 2027 on court. Registration is open now, spots are limited.',
    cards: ['new-year-kickoff-mixer', 'ladies-padel-morning', 'ash-winter-league-round-1'],
    more: [],
  },
]

export const PAST_PHOTOS = [
  { id: 'big', image: 'events/past-sunset-courts.jpg', alt: 'The courts at sunset' },
  { id: 'p1', image: 'events/handshake.jpg', alt: 'Players shaking hands after a match' },
  { id: 'p2', image: 'events/kids-celebrating.jpg', alt: 'Kids celebrating on court' },
  { id: 'p3', image: 'events/racket-tap.jpg', alt: 'Two players tapping rackets' },
  { id: 'p4', image: 'events/tournament-winners.jpg', alt: 'Tournament winners' },
]

export const eventById = (id) => EVENTS.find((event) => event.id === id)

// colours for one event (an event can override its kind's chip colours)
export const eventColours = (event) => ({ ...KINDS[event.kind], ...event.chip })
