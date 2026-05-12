# Modern Grocery eCommerce MVP

A modern mobile-first eCommerce platform for grocery and product-based stores, built with React.js, Node.js, Express.js, MongoDB, Redux Toolkit, Tailwind CSS, JWT authentication, Razorpay and Shiprocket integration points, and a role-based admin panel.

## What is included

- Responsive storefront with home banners, categories, search, product details, wishlist, cart, checkout, profile, and orders
- Admin dashboard with product, category, banner, coupon, order, customer, inventory, and shipping management views
- REST API with JWT auth, role-based protection, validation, security middleware, and error handling
- Payment and shipping service stubs for Razorpay and Shiprocket integration
- Deployment and API documentation

## Project structure

- `client` - React.js frontend
- `server` - Express.js + MongoDB backend
- `docs` - API and deployment notes

## Requirements

- Node.js 18+
- MongoDB Atlas or a local MongoDB instance

## Setup

1. Install dependencies from the repository root:

```bash
npm install
```

2. Configure environment files:
- `server/.env`
- `client/.env`

3. Start both apps in development:

```bash
npm run dev
```

## Default URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000/api`

## Seed an admin user

Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `server/.env`, then run the seed script:

```bash
npm run seed:admin --workspace server
```

## Notes

- Razorpay and Shiprocket are wired as integration-ready service layers. Provide valid credentials to enable live processing.
- The platform is designed as a stable MVP with clean boundaries for future scaling.# eCommerce
