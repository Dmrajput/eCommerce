# API Documentation

Base URL: `/api`

## Auth
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `PUT /auth/profile`

## Catalog
- `GET /categories`
- `GET /products`
- `GET /products/featured`
- `GET /products/deals`
- `GET /products/:slug`
- `GET /products/search?q=`

## Cart
- `GET /cart`
- `POST /cart/items`
- `PUT /cart/items/:itemId`
- `DELETE /cart/items/:itemId`
- `POST /cart/coupon`

## Orders
- `POST /orders`
- `GET /orders/me`
- `GET /orders/:id`
- `GET /admin/orders`
- `PATCH /admin/orders/:id/status`

## Admin
- `GET /admin/dashboard`
- `CRUD /admin/products`
- `CRUD /admin/categories`
- `CRUD /admin/banners`
- `CRUD /admin/coupons`
- `GET /admin/customers`
- `PUT /admin/shipping`

Authentication uses `Authorization: Bearer <token>`.