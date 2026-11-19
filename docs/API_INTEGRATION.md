# API integration points (NestJS + PostgreSQL + Prisma)

The UI never imports mock data directly. It calls `src/services/api/*`, which use
`withMock(path, mockFn)`:

- `VITE_API_URL` empty → mock data from `src/mocks/`.
- `VITE_API_URL` set (e.g. `https://api.mindsatzen.com`) → `fetch(VITE_API_URL + path)`.

Requests send `credentials: "include"` so NestJS can use an **httpOnly session cookie** — no
tokens or secrets in frontend code. Responses should match `src/types/index.ts`.

## Shop
| Method | Path | Used by |
| --- | --- | --- |
| GET | `/shop/categories` | Shop home, category page |
| GET | `/shop/products?category=:slug` | Shop home, category page |
| GET | `/shop/products/:slug` | Product page |
| POST | `/shop/cart` (later) | Replace the browser-only bag in `lib/cart/cart-provider.tsx` |
| POST | `/shop/checkout` (later) | Checkout — payment provider TBD |

## Zen Space
| Method | Path | Used by |
| --- | --- | --- |
| GET | `/zen/articles`, `/zen/articles/:slug` | Learn |
| GET | `/zen/stories`, `/zen/stories/:slug` | Healing Out Loud |
| POST | `/zen/stories` (later, moderated) | Share your story |
| GET | `/zen/confessions` | Confessions |
| POST | `/zen/confessions` (later, moderated) | Confession composer |
| GET | `/zen/community/spaces`, `/zen/community/threads` | Connect |
| GET | `/zen/professionals`, `/zen/professionals/:id` | Find Help |
| GET | `/zen/events`, `/zen/events/:id` | Events |
| POST | `/zen/events/:id/register` (later) | Event page |
| GET | `/zen/reflect/prompts` | Reflect |
| GET | `/zen/grow/tracks` | Grow |

## Account (auth required)
| Method | Path | Used by |
| --- | --- | --- |
| POST | `/auth/signup`, `/auth/login`, `/auth/logout`, `/auth/forgot-password` | Auth screens |
| GET / PATCH | `/me` | My MAZ, Profile |
| GET | `/me/saved` | My MAZ |
| GET / POST | `/me/reflections` | Reflect, My MAZ (private) |
| GET | `/me/notifications` | My MAZ |
| GET | `/me/orders` | My MAZ |
| PATCH | `/me/settings` (later) | Settings |

## "Coming soon" spots to wire later
Search for `useSignInPrompt` (save, register, share, contact) and `DemoNotice` (preview-only screens).
