# Deployment Guide

## Frontend
- Build the React app with `npm run build --workspace client`
- Deploy the `client/dist` output to Vercel or Netlify
- Set `VITE_API_URL` to your backend URL

## Backend
- Deploy the Express app to Render or a VPS
- Set `NODE_ENV=production`
- Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `RAZORPAY_*`, and `SHIPROCKET_*` values
- Start the server with `npm run start --workspace server`

## Database
- Use MongoDB Atlas for production
- Create a database user and allow access from your deployment IPs

## Environment checklist
- `server/.env` configured
- `client/.env` configured
- Admin seed variables set if you want a pre-created admin account