# Flat Rate Master — Landing Page

High-converting, single-page marketing site for **Flat Rate Master**, a local-first RO tracker and Vision AI tool for flat-rate automotive technicians.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4
- [Lucide React](https://lucide.dev) icons
- `@vercel/analytics` for custom event tracking

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's on the page

- **Hero** — headline, subheadline, primary "Log in with Google" CTA
- **Flat-Rate Leakage Estimator** — interactive ROI calculator (hourly rate, flagged hours/week, lost minutes/day) that computes estimated annual lost pay client-side
- **Feature highlights** — Vision AI RO Scanner, Pay Period Audit, 100% Local-First Architecture
- **Final CTA** + footer

## Authentication

This project does **not** implement authentication. All CTA buttons link out to the existing app at `https://app.flatratemaster.com`, which handles Google SSO via Clerk. See `src/lib/constants.ts`.

## Analytics

Custom events are tracked via `src/lib/analytics.ts`:

- `ROI Calculator Used` — fired (debounced) when a visitor interacts with the leakage estimator
- `Google SSO Clicked` — fired when any CTA button is clicked

Events are sent through `@vercel/analytics`'s `track()` bridge when the `<Analytics />` component is mounted (production/Vercel), and logged to console in development.

## Build & Verify

```bash
npx tsc --noEmit
npm run build
npm run lint
```

## Deployment

Intended to be deployed on [Vercel](https://vercel.com) under the domain `flatratemaster.com`.
