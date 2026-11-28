# Decisions Log
Format: ID, date, decision, why, status. Add new ones at the bottom.

## D-001 · 2026-11-26 · Mobile: Expo (React Native) + TypeScript
Why: one codebase for Android and iOS, fits the JavaScript background, Expo handles builds. Status: Accepted.
Note: use development builds (not only Expo Go). Check the Reanimated / Hermes V1 memory issue notes before adding animation libraries.

## D-002 · 2026-11-26 · Backend: Supabase
Why: Postgres + PostGIS for location, Auth, Storage, Realtime, Edge Functions without managing servers. Free for dev, move to Pro before pilot. Status: Accepted.

## D-003 · 2026-11-26 · MVP scope: 1 domain (vegetables/grocery), 1 city, few pincodes
Why: solo build, avoid stalling. Domain templates stay in the design, other domains come after the first flow works. Status: Accepted.

## D-004 · 2026-11-26 · Docs live in the git repo (markdown) as source of truth
Why: AI tools read them directly, versioned with code, no drift. Other tools only link to them. Status: Accepted.

## D-005 · 2026-11-26 · Tasks in Linear (free plan), archive finished issues
Why: fast, GitHub integration, solo friendly. Fallback: GitHub Projects. Status: Proposed.

## D-006 · 2026-11-26 · Entitlement engine from day one
Why: package system is a core business feature. Status: Accepted.

## D-007 · 2026-11-26 · COD first, Razorpay after the core order flow works
Why: reduce early complexity. Status: Proposed.

## D-009 · 2026-11-28 · Design system packages: Google Fonts (Manrope + Noto Sans Tamil), expo-blur, lucide-react-native
Why: Manrope and Noto Sans Tamil cover clean English + Tamil typography via expo-font without a native rebuild; expo-blur gives real Android/iOS glassmorphism (with a plain translucent fallback prop for low-end Android); lucide-react-native + react-native-svg replaces deprecated @expo/vector-icons with one crisp SVG icon family. Status: Accepted.
