# Padel Park × Ash Lounge website (React)

Built from the Figma file "PadelPark-Website".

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
| `/products` (also `/menu`) | Menu (drinks, "My order" checkout next to the filters) |
| `/court-booking` | Court Booking (choose court → details → payment → summary) |
| `/community` | Community (social links, reviews, "Review us" form) |
| `/membership` | Membership (benefits, plans, FAQ) |
| `/profile` | Profile (account, stamps, points, rewards, subscriptions, booking history) |
| `/login`, `/signup` | Log In, Sign Up |

Events opens a "coming soon" page.

## Folders
```
src/
  main.jsx, App.jsx, index.css   app entry, routes, global styles
  pages/        one file per page
  components/   reusable UI: Frame (draws a page's layers), Photo, Chrome (nav + footer),
                ui (Button, Dropdown, Avatar, IconButton…), Summary, VisaForm, CourtCard,
                LoyaltyCard, RewardCard, SocialCard, StampCard, PhotoCarousel, Reviews, Modal, cart
  lib/          logic with no UI: theme (colours, fonts), paths (asset and photo URLs),
                account, booking, orders, card (Visa checks), receipt, reviews, useCarousel
  data/         page layouts exported from Figma (positions, sizes, text)
public/
  photos/       plain photos; their radius, border, shadow and tilt are drawn in code (components/Photo.jsx)
  assets/       icons, script lettering and artwork that are images in the design
```

## Notes
- Pages are laid out at the design width (1440px) and scaled to the browser width.
- Accounts, bookings, reviews and orders are stored in the browser (localStorage) for now; swap the functions in `src/lib/` for a real API.
- Payments are a demo: the Visa form validates the card but nothing is charged.
