# The Fugees: 30th Anniversary of The Score (port 4006)

Local version of fugees.com/pages/tour. The Brooklyn (Barclays Center, Dec 17, 2026) **Buy now** button no longer redirects to Ticketmaster. It opens a checkout hosted on this site, powered by Show Stop's ticketing bridge API (proxied at `/bridge`).

Flow: `#/2a` tour page → `#/2b?venue=fugees-brooklyn` sign-in → `#/2c` seats (live seating diagram) → `#/2d` payment → `#/2e` mobile ticket + add-ons.

- Branding, date and FAQ: `src/data/tour.ts`. Theme colours: CSS variables at the top of `src/index.css`.
- Inventory and prices: `FUGEES_SEATING` / `FUGEES_STOPS` in `../fanclub-demo/src/db/tourSeed.ts` (the stop id must match).
- The Brooklyn date is fixed at Dec 17, 2026 and is not shifted by the sandbox's relative-date reset.
- Run: `npm run demo` from the repo root, then open http://127.0.0.1:4006/#/2a. Default fan: `fan@example.com`.
