# Minds at Zen (MAZ) — Frontend Architecture

The plan behind the prototype: what was built and why.

## 1. Page structure

| Area | Pages |
| --- | --- |
| MAZ | Home (landing), About MAZ |
| MAZ Shop | Shop home, Category listing, Product detail, Bag, Checkout preview |
| Zen Space | Overview, Learn (+ article), Healing Out Loud (+ story), Confessions, Connect, Events (+ event), Find Help (+ profile), Reflect, Grow |
| Account | Sign up, Log in, Forgot password, Profile, Settings, My MAZ |

Progressive disclosure ("show the path, not everything on the path"): lists show short preview
cards; details live on their own page or expand on demand.

## 2. Route structure (TanStack Router, file-based — one file in `src/routes/` = one URL)

```text
/                         index.tsx
/about                    about.tsx
/shop                     shop.index.tsx
/shop/category/:slug      shop.category.$slug.tsx   ("all" lists everything)
/shop/product/:slug       shop.product.$slug.tsx
/shop/cart                shop.cart.tsx
/shop/checkout            shop.checkout.tsx
/zen                      zen.tsx (layout + Zen nav) and zen.index.tsx
/zen/learn[/:slug]        zen.learn.index.tsx, zen.learn.$slug.tsx
/zen/healing-out-loud[/:slug]   zen.healing-out-loud.index.tsx, zen.healing-out-loud.$slug.tsx
/zen/confessions          zen.confessions.tsx
/zen/connect              zen.connect.tsx
/zen/events[/:id]         zen.events.index.tsx, zen.events.$id.tsx
/zen/help[/:id]           zen.help.index.tsx, zen.help.$id.tsx
/zen/reflect              zen.reflect.tsx
/zen/grow                 zen.grow.tsx
/login /signup /forgot-password /profile /settings /my-maz
```

**Why TanStack Router instead of React Router?** Lovable projects run on TanStack Start. It does
what React Router does (links, URL params, nested layouts) and adds typed links and per-page SEO
tags. The NestJS backend is unaffected.

## 3. Component architecture

```text
__root.tsx → ThemeProvider → CartProvider → SiteHeader / page / SiteFooter / CartSheet
zen.tsx    → ZenSubnav + Zen page
```

- `components/ui/` — base blocks with brand variants (`<Button variant="honey">`, `<Badge variant="comingSoon">`).
- `components/layout/` — header, footer, bag panel, theme toggle.
- `components/brand/` — logo, 3D hero scene, tilting product image, `usePointerTilt`.
- `components/common/` — section headings, page headers, demo notices, sign-in prompt, save button.
- `components/shop/`, `components/zen/` — domain cards (ProductCard, EventCard, StoryCard…).
- `components/account/` — shared auth screen layout.

Route files stay thin: load data, arrange components.

## 4. Folder structure

```text
src/
  assets/images/      photos + index.ts registry (swap images in one place)
  components/         see above
  config/site.ts      brand name, navigation, currency, API base URL
  lib/                theme, cart logic, formatting, tone → colour classes
  mocks/              realistic sample data (replaced by API responses later)
  services/api/       one function per future REST endpoint
  services/queries.ts TanStack Query options used by pages
  types/              shared TypeScript domain types (mirror backend DTOs)
  routes/             pages
  test/               rule tests (vitest)
docs/                 this file + API_INTEGRATION.md
```

## 5. Theme

- Colours are oklch design tokens in `src/styles.css`: `olive`, `honey`, `lemon`, `linen`,
  `espresso`, supporting `clay` and `lagoon`, and soft `tint-*` surfaces with matching text colours.
- Dark mode redefines the same tokens as a deep espresso night with glowing honey — not black.
- `ThemeProvider` saves `light | dark | system` in localStorage (`maz-theme`). Light is the default;
  System follows the device. A tiny `<head>` script applies the theme before first paint.
- Toggle in the header (sun/moon) or Settings → Appearance.

## 6. Images

- Every image is imported once in `src/assets/images/index.ts` with descriptive alt text.
- Mock data refers to images by key — replacing a placeholder means replacing one file.
- Aspect ratios by content: products 4:5, articles 3:2, events 16:10, portraits 4:5.
- Current images are AI-generated placeholders; replace with real product photography when ready.

## 7. 3D

- **CSS 3D, no extra libraries.** `HeroScene` floats two "portal" cards (Zen Space + Shop) and
  shapes at different depths, tilting gently with the pointer. `TiltImage` tilts product photos.
- `usePointerTilt` switches off for reduced-motion users and touch devices (static angled view).
  All animations stop under `prefers-reduced-motion`.
- **Why not React Three Fiber yet?** three.js adds roughly 150 KB+ and complicates server rendering.
  For a true 3D model later (e.g. a rotating hoodie), add it lazy-loaded on one page.

## 8. Future NestJS API

See `docs/API_INTEGRATION.md`. `services/api/client.ts` uses mocks by default;
individual service reads opt into the REST API with `VITE_API_URL` configured.
Currently only Shop reads and Zen article reads are opted in.

## Conflicts & open decisions

1. React Router requested → TanStack Router used (platform requirement, same capabilities).
2. Real prices not supplied → placeholder KES prices, always labelled "Placeholder".
3. No logo/fonts supplied → temporary sun-ring mark (from the product embroidery); Fraunces + Plus Jakarta Sans.
4. Confessions/community need a moderation policy before real posting.
5. Find Help needs a professional-verification process before launch.
6. Payment provider (M-Pesa, card) not chosen — shown as "coming soon".
