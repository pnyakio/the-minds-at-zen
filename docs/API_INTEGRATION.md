# API integration points (NestJS + PostgreSQL + Prisma)

The UI never imports mock data directly. It calls `src/services/api/*`, which use
`withMock(path, mockFn)`. API use is opt-in per service:

- `VITE_API_URL` empty → all services return mock data.
- `VITE_API_URL` set → only services passing `{ useApi: true }` call `fetch(VITE_API_URL + path)`.
- Other services continue returning their mock data even while `VITE_API_URL` is set.

Local development uses `.env.local` with `VITE_API_URL=http://localhost:3000/v1`.
The Vite development server runs on `http://localhost:8080`; the backend's
`FRONTEND_ORIGINS` must include that exact origin.

Requests send `credentials: "include"` so NestJS can use an **httpOnly session cookie** — no
tokens or secrets in frontend code. Responses should match `src/types/index.ts`.

## Shop

These read services are currently connected to the NestJS API. On an HTTP error
or network failure they surface the error rather than showing mock data. A 404
from a product detail endpoint maps to `null` to preserve the existing not-found
route behavior.

| Method | Path | Used by |
| --- | --- | --- |
| GET | `/shop/categories` | Shop home, category page |
| GET | `/shop/products?category=:slug` | Shop home, category page |
| GET | `/shop/products/:slug` | Product page |
| POST | `/shop/cart` (later) | Replace the browser-only bag in `lib/cart/cart-provider.tsx` |
| POST | `/shop/checkout` (later) | Checkout — payment provider TBD |

## Zen Space

Only article list and detail reads are currently connected to the NestJS API.
Other Zen services remain on mock data. Article detail 404 responses map to
`null`; other HTTP and network errors are surfaced without mock fallback.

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
