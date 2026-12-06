# MAZ API — Stage 1 public read slice

This is a standalone NestJS API project. It does not change or depend on the
frontend source code at runtime. The current slice includes the HTTP
foundation, public Shop reads and public Zen article reads. It does not add
authentication, checkout, payments, email, user-generated content or storage.

## Requirements

- Node.js 20 or newer and npm
- Docker with the Compose plugin (only when running PostgreSQL locally)

## Local setup

```sh
npm install
Copy-Item .env.example .env
docker compose up -d
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

The committed environment file contains placeholders for local development
only. Replace those values in a local `.env` when necessary; never use the
placeholder database password in a deployed environment. The API validates
`NODE_ENV`, `PORT`, `DATABASE_URL`, and `FRONTEND_ORIGINS` at startup.
`API_PUBLIC_URL` is also validated and is required in production. It is used to
generate absolute image URLs; `PUBLIC_ASSET_DIRECTORY` can override the local
frontend image directory when the API is deployed separately.

- Health: `GET http://localhost:3000/v1/health`
- OpenAPI UI: `http://localhost:3000/docs` (available outside production only)
- Shop: `GET /v1/shop/categories`, `GET /v1/shop/products`,
  `GET /v1/shop/products/:slug`
- Zen Learn: `GET /v1/zen/articles`, `GET /v1/zen/articles/:slug`
- PostgreSQL: `localhost:5432`, database/user `maz`; Compose values can be
  overridden using local environment variables.

The read endpoints return public content only. Product prices remain marked as
placeholders, and the affirmation deck remains `coming-soon`; no purchase or
checkout endpoint exists. Article details are only returned for published rows.
Images are served from the repository's existing `src/assets/images` directory
for local development, or from `PUBLIC_ASSET_DIRECTORY` when hosted separately.

## Development checks

```sh
npm run prisma:validate
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm test
npm run test:e2e
npm run typecheck
npm run build
```

Prisma validation and client generation need a syntactically valid
`DATABASE_URL`, but do not require the database server to be running. Migrations
and seeding require a reachable PostgreSQL instance.

## Foundation behavior

- `/v1` is the global API prefix.
- `cookie-parser` makes request cookies available to future modules; this slice
  does not define authentication, sessions, or CSRF behavior.
- A global throttler allows 100 requests per client IP per minute by default;
  no route-specific or authentication-related limits exist yet.
- The global validation pipe transforms DTOs, strips no unknown fields, and
  rejects non-whitelisted fields.
- HTTP errors use a consistent JSON envelope and internal exception details
  are not exposed.
- Helmet sets standard security headers. CORS allows credentials only for
  explicit comma-separated origins in `FRONTEND_ORIGINS`; wildcard origins are
  rejected.
- `nestjs-pino` emits structured request logs, assigns or validates a request
  ID and returns it in `X-Request-Id`. Authorization, cookie, and CSRF headers
  are redacted.
- Swagger is exposed at `/docs` in development/test and omitted in production.
- Prisma is available through `PrismaModule` and connects/disconnects with the
  Nest application lifecycle. The `/v1/health` endpoint is a process check; it
  does not prove PostgreSQL connectivity.

## Scope boundary

This slice does not implement auth, sessions, CSRF, checkout, carts, user
submissions, reflections, moderation, events, professionals, or admin APIs.
There is no purchase flow, because every seeded product price is a placeholder.
