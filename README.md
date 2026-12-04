# DopaBazaar — fake shopping for India

Shop everything. Spend ₹0.

DopaBazaar is a "dopamine shopping" simulator for India, inspired by the
Korean dopamine-store trend (and apps like FakeHaul, DopaSpace, FakeMall).
Browse a catalog of Indian products, fill your cart, check out, watch the
parcel "ship" and "arrive" — without spending a single rupee and without
ever entering real payment or personal details.

## What it is

- **Catalog** — 70 generic Indian products across Fashion, Electronics,
  Home, Beauty, Kitchen, Footwear and Toys, with ₹ prices, MRP strike-through,
  ratings and reviews. Product names and descriptions are written for this
  app; no real brand listings are copied and there are no product photos in
  v1 (coloured placeholder tiles instead).
- **Diwali Big Sale mode** — sale banner plus a daily-deals strip (3 products
  a day, extra 10% off, picked deterministically by date).
- **Browse** — category filter, text search, sort by popularity / price /
  discount, product detail view.
- **Cart + wishlist** — quantities, savings summary, everything stored
  locally on the device (AsyncStorage). No account, no login.
- **Fake checkout** — an auto-generated fake persona (Indian name, address,
  phone) is pre-filled and shown as **non-editable**. The total is shown as
  "₹0 paid".
- **Fake order tracking** — after checkout the order moves through
  placed → packed → shipped → out for delivery → delivered, with a timeline
  UI. Order history keeps past fake orders.
- **Buy for real** — product and order screens link to the same product's
  search page on Amazon India and Flipkart (plain `https` links, **no
  affiliate IDs yet** — add those after affiliate accounts exist).
- **Playful touches** — daily visit streak, daily deals, confetti burst when
  an order is placed. Sound-free.

## The no-card-info rule (design, not just policy)

This app **never asks the user to type card info, address, phone or email**
— not even fake ones. Reasons:

1. Some users will type real card numbers into any card-shaped field.
2. Fake order/delivery screenshots can be misused to scam sellers.
3. Collecting financial-looking data invites Play Store policy trouble.

So the persona is auto-generated, the checkout form is pre-filled and
locked, and there is no card form anywhere — not even a fake one. The
checkout screen says this in plain words. Do not add card fields later.

## Tech

- Expo SDK 58, React Native 0.88, React 19.3, TypeScript (strict).
- **One codebase for Android + web** (react-native-web). No backend, no API
  keys, no analytics SDKs, no ads SDKs.
- Navigation is a small state machine in `App.tsx` (tabs + stack history).
  The template's AGENTS.md suggests Expo Router; v1 deliberately uses the
  simpler state machine to keep the single-screen flow robust for web
  export. Router can be adopted later if the screen count grows.
- State lives in `src/store.tsx` (React context + AsyncStorage).

## File layout

```
App.tsx               Root: ShopProvider, tabs, navigation, celebration
app.json              Name DopaBazaar, slug dopabazaar,
                      android package com.dopabazaar.app, scheme dopabazaar
index.ts              Expo entry
src/
  data.ts             70 products, categories, sale config, daily deals,
                      fake personas, "buy for real" links, order stages
  store.tsx           Cart / wishlist / orders / streak, local persistence
  components.tsx      ProductCard, tile visual, stars, confetti
  screens.tsx         Home, Product, Wishlist, Cart, Checkout, Orders, Track
dist/                 Static web export (generated, not committed)
```

## Run it

```bash
cd ~/workspace/dopamine-shopping-india
npm install

npm run web        # website: http://localhost:8081
npm run android    # Android via Expo Go / dev build (needs Android setup)
npm start          # dev server, pick a target from the menu

npm run typecheck  # npx tsc --noEmit
npm run export:web # npx expo export --platform web  -> dist/
```

Verified 2026-12-04: `typecheck` clean, `expo export --platform web`
succeeds (dist/index.html + 582 KB bundle), `expo-doctor` 20/20 checks pass.

## $0 hosting plan (website)

GitHub Pages (free). The web export is fully static (`dist/`):

```bash
# in a GitHub repo (create it when ready — NOT done yet):
npm run export:web
# publish the dist/ folder to GitHub Pages (repo Settings -> Pages,
# or `gh-pages` branch). No server, no build minutes beyond the export.
```

Notes: GitHub Pages serves the SPA fine because the app is a single
`index.html` with no client-side routing. If a custom domain is added
later, keep it on the free Pages tier.

## Android (APK) — EAS, later

The project is EAS-ready: `app.json` has `android.package`
`com.dopabazaar.app`. Not built yet — building needs:

1. An Expo account (free tier is enough for a first build) — `npx eas-cli@latest login`.
2. `npx eas-cli@latest init` in this folder (creates `eas.json`).
3. `npx eas-cli@latest build --platform android --profile preview` — this
   produces an APK install file. EAS free tier includes a monthly build
   allowance; check the current free allowance before running it.

No EAS build has been run. No cloud resources of any kind were created for
this project — no Azure, no paid services, $0 spent.

## Money model (later, not in v1)

- Affiliate deep-links: add Amazon Associates / Flipkart affiliate IDs to
  the URLs in `src/data.ts` (`amazonSearchUrl`, `flipkartSearchUrl`) once
  accounts exist.
- Optional premium (remove ads / extra personas) and ads — neither is in
  v1, and ads would only be added after the core loop proves sticky.

## Known limitations (v1)

- No product photos — coloured tiles with initials. AI-generated photos or
  affiliate catalog images are the next step.
- Order tracking uses a compressed demo clock (one stage per minute) so the
  user can watch it move; a production build would use realistic courier
  ETAs. This is noted on the tracking screen.
- No push notifications — tracking updates only while the app is open.
  Local notifications can be added with `expo-notifications` later.
- No iOS build configured (Android + web only, per the brief).
```

## What still needs the user

- **Expo account** (free) when he wants the Android APK via EAS Build.
- **GitHub repo** for the web build when he wants the website live on
  GitHub Pages.
- **Affiliate IDs** (Amazon Associates / Flipkart) later, if he wants the
  "buy for real" links to earn money.
