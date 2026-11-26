# My Shop — Product Requirements (MVP)

## Vision
Every neighbourhood shop online in 10 minutes, and every customer finds what they need from nearby shops.

## MVP target
- 1 city, a few pincodes, 5 to 10 pilot shops
- 1 domain: vegetables and grocery
- Languages: English + Tamil

## Users
- Shop owner (phone login, non-technical)
- Customer (phone login)

## MVP features
### Shop side
1. Phone OTP login, choose "I run a shop"
2. Shop setup: name, photo, address, hours, Target Zone (pincodes or radius), delivery fee, minimum order
3. Inventory: add/edit products (name, price, unit kg/piece/bunch, stock, photo), low-stock flag
4. Orders: see new orders (with alert), accept or reject, update status (packed, out for delivery, delivered)
5. Basic dashboard: today's sales, new orders, low stock
6. Plan screen showing Free tier usage (products used, orders this month)

### Customer side
1. Phone OTP login, choose "I'm a customer"
2. Set location / address
3. Home: nearby shops that serve this location
4. Shop page with products
5. Cart (one shop per cart), checkout with COD first (online payment after core flow works)
6. Order tracking (status timeline)
7. Order history

## Free tier limits (MVP, to validate)
25 products, 30 online orders per month, 1 Target Zone, basic inventory, basic daily sales.

## Later (not MVP)
Purchases/suppliers, billing/POS, customer ledger, reports, offers, AI features (photo-to-listing, voice stock entry, restock suggestions, smart search), Razorpay payments, rider app, more domains, Growth/Pro/Business plans live.

## Package plan (hypothesis, validate with shops)
Free, Growth (about 299/month), Pro (about 799/month), Business (custom). Paid features are attached to plans through feature keys, not code.

## Brand and UI
- Icon: small cartoon shop, customer waiting, red + white
- App UI: glassmorphism, white + purple + soft black, bottom bar
- Tokens: bg #F7F5FC, primary #6F4FD8, primary soft #ECE6FB, ink #1E1A2B, muted #6B6580

## MVP success criteria
- 5 pilot shops listed 10+ products each
- 50 real orders completed end to end
- Shops say they would keep using it
