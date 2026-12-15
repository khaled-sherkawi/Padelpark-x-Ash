# Padel Park × Ash Lounge website (React)

Website for Padel Park (padel courts) and Ash Lounge (coffee and shisha), built from the Figma file "PadelPark-Website".
**Live site:** https://padelpark-x-ash.vercel.app/

Desktop follows the design at 1440px; tablet (700–1099px) and phone (up to 699px) restack the same sections.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run lint       # oxlint (config in .oxlintrc.json)
```

## Pages
| Route | Page |
|---|---|
| `/` | Homepage |
| `/menu` (also `/products`) | Menu: every drink can be added, "My order" opens the checkout |
| `/court-booking` | Court Booking: choose a court → details → payment → summary → confirm |
| `/community` | Community: social links, reviews carousel, "Review us" form |
| `/membership` | Membership: benefits, plans, FAQ |
| `/profile` | Profile: account, stamps, points and rewards, plan, booking history |
| `/login`, `/signup` | Log In, Sign Up |

Events and any unknown address open a "coming soon" page.

## How the code is organised
```
src/
  main.jsx            fonts, global styles, router
  App.jsx             providers and routes
  pages/              one thin file per page: it only puts the page's sections in order
  components/
    layout/           Navbar, Footer, PageLayout, BrandLogos, ScrollToTop
    ui/               reusable pieces: Button, Modal, Dropdown, Accordion, TextField, Avatar, Icons...
    home/ menu/ booking/ community/ membership/ profile/ auth/
                      the sections of each page, each with its own CSS Module
    reviews/          ReviewCard + ReviewCarousel (homepage and Community)
    checkout/         SummaryDialog (bookings and drinks) and VisaForm
  context/            AuthContext (signed-in member), CartContext (drinks order), ToastContext (messages)
  hooks/              logic used by components: useAuth, useCart, useToast, useCarousel, useReviews,
                      useMemberStats, useCourtBooking
  services/           everything saved in the browser (accounts, bookings, court slots, points,
                      membership, reviews, receipts); storage.js is the only file touching localStorage
  data/               fixed content: courts, plans, menu, events, reviews, navigation links...
  utils/              small helpers: dates, money, names, validation, image paths
  styles/             tokens.css (colours, fonts, sizes) and global.css (reset, shared classes)
public/images/        images grouped by page, with readable names
```

Every component has a `Name.module.css` next to it. Colours, fonts and sizes come from the CSS variables in `styles/tokens.css`.

## Data
There is no server yet: accounts, bookings, reviews and orders are saved in the browser (localStorage) through `services/`.
Moving to a real API later only means changing the files in `services/`.
