# Padel Park × Ash Lounge website (React)

Built from the Figma file "PadelPark-Website": Homepage, Product (menu) page, Sign Up and Log In.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Pages
| Route | Figma frame |
|---|---|
| `/` | Homepage |
| `/products` (also `/menu`) | ProductPage |
| `/signup` | Sign Up |
| `/login` | Log In |

Events, Court Booking, Community, Profile and Membership are linked from the nav and open a "coming soon" page until they are built.

## How it matches the design
- Every layer is placed at its exact Figma position, size, colour, radius, shadow and font (layer data lives in `src/data/*.json`, rendered by `src/Frame.jsx`).
- The page is laid out at the design width of 1440px and scaled to the browser width, so it looks identical on any screen size.
- Fonts (Poppins, Bebas Neue, Big Shoulders Display, Comfortaa, Inter) are bundled locally through Fontsource.
- Photos, rotated text and script lettering are exported from Figma into `public/assets/` (named by Figma node id).

## What works
- Navigation, footer links and all buttons route to the right pages.
- Sign Up and Log In forms validate input and keep accounts in the browser (localStorage). Swap `src/pages/Auth.jsx` submit handlers for your real API.
- "+ Add" buttons add items to a cart (saved in localStorage) with a confirmation toast; hearts toggle favourites.
- Menu category chips scroll to their section; review arrows page through "1 of 3".
