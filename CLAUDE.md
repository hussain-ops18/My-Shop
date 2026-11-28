# My Shop — Project Rules (read this first, every session)

## What this is
My Shop is a mobile-first hyperlocal commerce app. Shops go online and choose where they serve (Target Zone). Customers only see shops that serve their location. Two logins: Shop owner and Customer. Multi-domain by design (clothing, vegetables/grocery, automobile...), MVP launches with ONE domain: vegetables and grocery.

## Who is building
One solo developer, learning while building. Rules for the assistant:
- Work in small steps. One step, then wait for "working" confirmation before the next.
- Give code in clearly split, copy-pasteable parts. Name the file path above every block.
- Explain the "why" in 1 or 2 lines, not long lectures.
- Chat language: Tanglish is fine. Code, comments, commit messages, docs: English.

## Session routine
1. Read `docs/PROGRESS.md` first.
2. Do only the current task. Do not start extra features.
3. At the end: update `docs/PROGRESS.md`. If a technical choice was made, add it to `docs/DECISIONS.md`.

## Stack
- Mobile: Expo (React Native) + TypeScript (strict) + Expo Router
- Backend: Supabase (Postgres + PostGIS, Auth, Storage, Realtime, Edge Functions)
- AI: Claude API, called ONLY from Supabase Edge Functions (never from the app)
- Payments: Razorpay (after MVP core is working)
- Admin web (later): Vue.js

## Repo layout
Expo SDK 58 template, routes live in src/app/
```
my-shop/
  CLAUDE.md
  docs/                 PRD, ARCHITECTURE, DECISIONS, PROGRESS, TOOLING
  apps/mobile/          Expo app
    src/app/(auth)/         login, role select
    src/app/(customer)/     customer tabs and screens
    src/app/(shop)/         shop tabs and screens
    src/components/ui/  glass design system components
    src/lib/            supabase client, helpers
    src/i18n/           en.json, ta.json
    src/theme/          tokens.ts
  supabase/
    migrations/         SQL migrations (source of truth for DB)
    functions/          Edge Functions
```

## Coding rules
- TypeScript strict. No `any` unless commented why.
- No secrets in the app. Only the Supabase anon key is allowed in the app.
- Every table has Row Level Security ON. Write the policy in the same migration as the table.
- Tenant data always carries `shop_id`.
- Gate paid features through the entitlement check (see ARCHITECTURE.md). Never hardcode plan names in UI logic.
- All user-facing text goes through i18n (English + Tamil). No hardcoded strings in screens.
- Use theme tokens and `ui/` components. No raw hex colours inside screens.
- Icons: one icon family. No emoji as icons.
- Do not add a new dependency without asking and noting it in DECISIONS.md.

## UI rules
- Style: liquid-glass glassmorphism. Palette: white + purple + soft black. Never harsh contrast, never pure black on pure white. Body text must keep WCAG AA contrast.
- Bottom bar navigation (floating glass pill). Customer: Home, Explore, Cart, Orders, Me. Shop: Home, Orders, Stock, Bill, More.
- It must not look AI-generated: no gradient blob heroes, no sparkle icons everywhere, real photos, human microcopy.

## Out of scope for MVP
Delivery rider app, multi-branch, supplier marketplace, loyalty points, advanced reports, other domains besides grocery, web customer app.
