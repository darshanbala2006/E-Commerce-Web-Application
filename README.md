# ShopPro - E-Commerce Backend (Node.js, Express, MongoDB)

REST API with JWT auth, role-based access (customer/admin), products, cart, wishlist, addresses,
orders, reviews, coupons, notifications, mock payments and admin analytics.
`frontend-demo/` holds a standalone browser-only storefront and admin UI (localStorage data, not wired to this API).

## Run locally
1. Install Node.js 18+ and MongoDB (or create a free MongoDB Atlas cluster).
2. `cd shoppro && npm install`
3. `cp .env.example .env` and set `JWT_SECRET` (and `MONGO_URI` for Atlas).
4. `npm run seed` (sample products, categories, coupons, users)
5. `npm start` -> http://localhost:5000 (API under `/api`, demo UI at `/`)

Logins: admin@shoppro.com / Admin@123, demo@shoppro.com / Demo@1234

## Collections
users, categories, products, carts, wishlists, addresses, orders (order items embedded), reviews, coupons, notifications.

## API (send `Authorization: Bearer <token>`)
- Auth: POST /api/auth/register, /login; GET/PUT /api/auth/me
- Products: GET /api/products?q=&category=&min=&max=&sort=new|lo|hi|rating&page=&limit=; GET /api/products/:id (with related); GET /api/products/categories; reviews at /api/products/:id/reviews
- Cart: GET/POST /api/cart; PUT/DELETE /api/cart/:productId
- Wishlist: GET /api/wishlist; POST /api/wishlist/:productId (toggle)
- Addresses: GET/POST /api/addresses; DELETE /api/addresses/:id
- Orders: POST /api/orders {addressId, coupon?, card:{number,expiry,cvv}}; GET /api/orders; PUT /api/orders/:id/cancel
- Notifications: GET /api/notifications; PUT /api/notifications/read
- Admin: GET /api/admin/stats, /orders, /users, /coupons; PUT /api/admin/orders/:id/status, /users/:id/block; POST/PUT/DELETE /api/products (multipart `images`); POST/DELETE coupons; POST /api/products/categories

Mock payment: card 4242424242424242 succeeds, 4000000000000002 is declined. No card data is stored.

## Security
bcrypt hashing, JWT expiry, helmet, rate-limited auth, express-validator input checks, image type/size limits, stock updates guarded against overselling.
