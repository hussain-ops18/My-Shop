# My Shop — Architecture (MVP)

## Principles
Modular, simple, solo-maintainable. Supabase does the heavy lifting. Database is the source of truth, changed only through migrations.

## Roles
`profiles.role` is `customer` or `shop_owner`. One phone can later hold both roles (future). Staff roles are later.

## Core tables (MVP)
| Table | Purpose | Key columns |
|---|---|---|
| profiles | One row per auth user | id (= auth.users.id), role, name, phone, language |
| shops | A shop | id, owner_id, name, domain, address, location (geography point), open_hours, delivery_fee, min_order, is_active |
| shop_zones | Where the shop serves | id, shop_id, type (pincode / radius), pincode, radius_km |
| products | Items | id, shop_id, name, price, unit, stock_qty, low_stock_at, image_path, is_active, attributes (jsonb) |
| addresses | Customer addresses | id, customer_id, label, line, pincode, location |
| orders | Orders | id, shop_id, customer_id, status, total, payment_method, address_snapshot, created_at |
| order_items | Lines | id, order_id, product_id, name_snapshot, price_snapshot, qty |
| order_events | Status history | id, order_id, status, at |

Order status: placed -> accepted -> packed -> out_for_delivery -> delivered (or rejected / cancelled).

## Entitlement engine (packages)
Goal: add a feature or change a plan without redeploying the app.
| Table | Purpose |
|---|---|
| plans | id, code (free, growth, pro, business), name |
| features | key (e.g. `products.max`, `orders.monthly`, `ai.photo_listing`), type (flag or quota) |
| plan_features | plan_id, feature_key, limit_value (null = unlimited) or enabled |
| subscriptions | shop_id, plan_id, status, valid_until |
| usage_counters | shop_id, feature_key, period, used |

Database functions: `has_feature(shop_id, key)` and `quota_remaining(shop_id, key)`. App and policies call these. Locked features show an upgrade hint, not a dead end.

## Location matching
- Customer address has a point and a pincode.
- A shop is visible if the customer's pincode is in its pincode zones OR the customer's point is inside its radius zone (PostGIS `ST_DWithin`).
- Exposed through a Postgres function `nearby_shops(customer_point, pincode)`.

## Security (RLS)
- Shops: owners read/write their own shop; customers read active shops only.
- Products: owner writes; customers read active products of visible shops.
- Orders: customer sees own orders; shop owner sees orders of own shop; status changes only by the shop owner (allowed transitions only).
- Never trust the client for price: order total is computed server side from product prices.

## Realtime
Supabase Realtime on `orders` for: new order alert (shop) and status updates (customer).

## AI (later)
Edge Function `ai-gateway`: checks entitlement and AI credits, calls the model, logs `ai_usage`. App never holds AI keys.

## Offline
Shop app: queue stock updates locally and sync when network returns (post-MVP hardening).

## Environments
`dev` (Supabase Free project) and `prod` (Supabase Pro project once pilot starts). Expo development builds, EAS for release builds.
