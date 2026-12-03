# Hotel Aerolink — Next.js, React & Node.js

A minimalist luxury hospitality website for **Hotel Aerolink**, built with **Next.js (App Router)**, **React**, **TypeScript**, and ready-to-extend **Node.js API route handlers**.

## Architecture

- [src/app/layout.tsx](src/app/layout.tsx) — Root layout loading `Cormorant Garamond` and `Plus Jakarta Sans` via `next/font/google` and global styles.
- [src/app/page.tsx](src/app/page.tsx) — Entry page rendering the interactive sanctuary experience.
- [src/components/HotelHomeClient.tsx](src/components/HotelHomeClient.tsx) — Main client orchestrator for the hero booking bar, sections, room modal, and booking drawer.
- [src/components/RoomsSection.tsx](src/components/RoomsSection.tsx), [TransitSection.tsx](src/components/TransitSection.tsx), [TestimonialsSection.tsx](src/components/TestimonialsSection.tsx), [RoomModal.tsx](src/components/RoomModal.tsx), [BookingDrawer.tsx](src/components/BookingDrawer.tsx) — Modular UI components.
- [src/data/hotel.ts](src/data/hotel.ts) — Shared TypeScript catalog for rooms, transit routes, testimonials, and pricing helpers.
- [src/app/api/reservations/route.ts](src/app/api/reservations/route.ts) — `POST /api/reservations` Node.js endpoint with server-side validation and total calculation.
- [src/app/api/newsletter/route.ts](src/app/api/newsletter/route.ts) — `POST /api/newsletter` Node.js endpoint for newsletter subscriptions.
- `public/images/` — Local proxy photography ready to swap with final client photos.

## Replacing Proxy Images

Replace these files in `public/images/` using the exact filenames (no code edits required):

| File | Usage | Recommended Aspect Ratio |
| :--- | :--- | :--- |
| `hero-lobby.jpg` | Full-bleed hero & Atelier Corner fallback | `16:9` landscape |
| `room-sanctuary.jpg` | Sanctuary King room card & modal | `4:3` landscape |
| `room-suite.jpg` | Horizon Suite card & modal | `4:3` landscape |
| `dining-lounge.jpg` | Aura Dining & Sky Bar showcase | `4:3` landscape |
| `wellness-spa.jpg` | The Thermal Sanctuary spa showcase | `4:3` landscape |

## Running Locally

Requires **Node.js 18.18+** (or Node 20+/22+).

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000`.
