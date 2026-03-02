# HeroFigures — Collectible Shop

E-commerce landing shop for Marvel & DC collectible figurines.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Zustand · Stripe

## Features

- 🛍️ Product grid with 6 figurines (Marvel + DC)
- 🛒 Persistent shopping cart (localStorage via Zustand)
- 💳 Stripe payment (Payment Element)
- 💱 Multi-currency: USD / EUR / GBP
- 📱 Fully responsive (mobile-first)

## Local Setup

```bash
# 1. Install deps
npm install

# 2. Create .env.local
cp .env.example .env.local
# Fill in your Stripe keys

# 3. Run dev server
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

```bash
# Option 1 — Vercel CLI
npm i -g vercel
vercel

# Option 2 — Git push
# Connect repo at vercel.com → "Import Project"
```

### Required Environment Variables on Vercel:

| Variable | Value |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_live_...` (from Stripe dashboard) |
| `NEXT_PUBLIC_STRIPE_KEY` | `pk_live_...` |

> Use `sk_test_` / `pk_test_` for testing.

## Stripe Setup

1. Go to [dashboard.stripe.com](https://dashboard.stripe.com/apikeys)
2. Copy **Publishable key** → `NEXT_PUBLIC_STRIPE_KEY`
3. Copy **Secret key** → `STRIPE_SECRET_KEY`

## File Structure

```
app/
  page.tsx              # Main landing (hero + product grid)
  cart/page.tsx         # Cart page
  checkout/page.tsx     # Checkout + Stripe
  checkout/success/     # Order confirmation
  api/checkout/route.ts # Stripe PaymentIntent API
components/
  Header.tsx            # Nav + currency switcher + cart icon
  ProductCard.tsx       # Product card component
lib/
  products.ts           # Product data + types
  store.ts              # Zustand cart store
  stripe.ts             # Stripe client
```
