# Callistus Clothing Site

A premium luxury fashion eCommerce platform built with Next.js 15, featuring designer collections from Gucci, Fendi, Dolce & Gabbana, Balenciaga, and more.

## Features

- **Luxury UI/UX** — Black, white, and gold aesthetic with elegant typography
- **Authentication** — Sign up, login, logout, and password reset
- **User Profile** — Full CRUD for profile information
- **Role-Based Access** — Admin and Customer roles
- **Age Categories** — Children, Teenagers, Youths, Adults
- **Product Catalog** — Search, filter by category/brand/size/color/price
- **Shopping Cart** — Add, remove, update quantities
- **Wishlist** — Save favorite products
- **Secure Checkout** — Order placement with shipping details
- **Order Management** — Track orders with status updates
- **Admin Dashboard** — Manage products, users, orders, inventory, and featured items
- **Responsive Design** — Mobile-first, works on all devices
- **SEO Optimized** — Meta tags, Open Graph, semantic HTML

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** SQLite with Prisma ORM
- **Auth:** NextAuth.js
- **State:** Zustand (cart persistence)
- **Animations:** Framer Motion
- **Validation:** Zod

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo Accounts

| Role     | Email                    | Password      |
|----------|--------------------------|---------------|
| Admin    | admin@callistus.com      | Admin@123     |
| Customer | customer@callistus.com   | Customer@123  |

## Project Structure

```
src/
├── app/                  # Pages and API routes
│   ├── api/              # REST API endpoints
│   ├── admin/            # Admin dashboard
│   ├── shop/             # Product catalog
│   ├── cart/             # Shopping cart
│   ├── checkout/         # Secure checkout
│   ├── profile/          # User profile CRUD
│   ├── orders/           # Order history
│   └── wishlist/         # Wishlist
├── components/           # Reusable UI components
├── lib/                  # Utilities, auth, validations
├── store/                # Zustand stores
└── types/                # TypeScript types
prisma/
├── schema.prisma         # Database schema
└── seed.ts               # Sample data
```

## Deployment

1. Set environment variables:
   - `DATABASE_URL` — Use PostgreSQL for production
   - `NEXTAUTH_SECRET` — Generate a secure random string
   - `NEXTAUTH_URL` — Your production URL

2. Build and deploy:
   ```bash
   npm run build
   npm start
   ```

Compatible with Vercel, Railway, and other Node.js hosting platforms.

## Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New Project** and import [gabrielW-tablet/clothing-site](https://github.com/gabrielW-tablet/clothing-site).
3. Add these environment variables in Vercel project settings:
   - `DATABASE_URL` — Use [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres) or [Neon](https://neon.tech) (SQLite does not work on Vercel serverless).
   - `NEXTAUTH_SECRET` — Run `openssl rand -base64 32` or use any long random string.
   - `NEXTAUTH_URL` — Your Vercel URL (e.g. `https://your-app.vercel.app`).
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — Optional, for Google sign-in.
4. Deploy. Vercel will run `npm run build` automatically.

After first deploy, run database setup against your production DB:
```bash
npx prisma db push
npx tsx prisma/seed.ts
```

## License

Private — Callistus Clothing
