# Minds at Zen (MAZ)

Minds at Zen is a wellbeing and lifestyle capstone prototype built around the idea **Discover. Reflect. Connect. Grow.** It brings a public wellness-content experience, called Zen Space, together with a small MAZ Shop catalogue. This repository contains the React frontend and a separate NestJS API backed by PostgreSQL.

The frontend project is maintained in [Lovable](https://lovable.dev/projects/f507cf66-5f30-4a6d-beb9-56e0c4e5e464).

- **GitHub repository:** [https://github.com/pnyakio/the-minds-at-zen](https://github.com/pnyakio/the-minds-at-zen)

## Live application

- **Frontend:** [https://the-minds-at-zen.lovable.app](https://the-minds-at-zen.lovable.app)
- **Backend API:** [https://maz-api-v38d.onrender.com](https://maz-api-v38d.onrender.com)
- **Health check:** [https://maz-api-v38d.onrender.com/v1/health](https://maz-api-v38d.onrender.com/v1/health)

The public health check, Shop categories, and Zen articles endpoints responded when checked on 6 December 2026. The health endpoint confirms that the API process responds; it is not itself a database-readiness check.

## What is implemented

| Area | Current implementation |
| --- | --- |
| Frontend | Responsive MAZ landing pages, Shop and Zen Space views, navigation, product/article details, theme preferences, and a prototype browser-side bag. |
| Shop API | Public category, product-list, category-filter, and product-detail reads backed by Prisma/PostgreSQL. |
| Zen API | Public published-article list and detail reads backed by Prisma/PostgreSQL. The backend accepts topic, kind, and text query parameters; the current UI topic buttons filter the loaded results in the browser. |
| Images | Product and article image paths are mapped to absolute API URLs and served from the backend's static image route. |
| Development data | Mock data remains in use for features not opted into the API. |

### Prototype boundaries

The browser-side bag is not a server-side cart. Checkout and payment are not implemented. Account screens do not provide authentication or user sessions. Story submissions, confessions, moderation, saved content, private reflections, events, professional profiles, and community interactions are not connected to backend workflows; their UI data is mock or preview content. Product prices are marked as placeholders, and affirmation cards are marked as coming soon. Do not treat the prototype as a live commerce or mental-health service.

## Technology

- **Frontend:** React 19, TypeScript, TanStack Start/Router/Query, Vite, Tailwind CSS, Vitest.
- **Backend:** NestJS 11, TypeScript, Prisma ORM, Jest, Supertest.
- **Database:** PostgreSQL with Prisma Migrate.
- **Hosting:** Lovable frontend deployment and Render API deployment.

## Architecture

```text
Browser
  └─ React + TanStack routes/queries
       └─ src/services/api/*
            ├─ opted-in Shop and Zen article reads → NestJS /v1 API
            └─ other reads → local mock data
                 └─ NestJS services and response mappers
                      └─ Prisma ORM → PostgreSQL
```

The frontend uses `VITE_API_URL` as the API base URL. Setting it does not switch every feature to the backend: only services explicitly configured for API reads use it. See [docs/API_INTEGRATION.md](docs/API_INTEGRATION.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for further detail.

The implemented public API endpoints are:

```text
GET /v1/health
GET /v1/shop/categories
GET /v1/shop/products
GET /v1/shop/products?category=<slug>
GET /v1/shop/products/:slug
GET /v1/zen/articles
GET /v1/zen/articles?topic=<topic>&kind=<kind>&q=<text>
GET /v1/zen/articles/:slug
```

## Local setup

Use Node.js 20 or newer. The frontend and backend are separate npm projects and should run in **separate terminals**.

### Backend and existing local PostgreSQL

The default setup uses an existing local PostgreSQL installation:

1. In pgAdmin, create a database named `maz_db` (or connect to the `postgres` database and run `CREATE DATABASE maz_db;`). Skip this step if it already exists.
2. In **Terminal 1**, enter the backend folder, install dependencies, and copy the sample environment file:

   ```powershell
   Set-Location maz-api
   npm install
   Copy-Item .env.example .env
   ```

3. Edit `maz-api/.env` and replace only `DATABASE_URL` so it uses your local PostgreSQL username, password, host, port, and database name. For the common local `postgres` user, the format is:

   ```dotenv
   DATABASE_URL="postgresql://postgres:<URL_ENCODED_PASSWORD>@localhost:5432/maz_db?schema=public"
   ```

   Replace the placeholder with your password after URL-encoding reserved characters. If your PostgreSQL username differs, use that username instead. Do not commit `.env` or share its contents.
4. Still in Terminal 1, run the existing backend scripts:

   ```powershell
   npm run prisma:generate
   npm run prisma:validate
   npm run prisma:migrate
   npm run prisma:seed
   npm run start:dev
   ```

   Keep this terminal running. `prisma:migrate` invokes `prisma migrate dev` and is for local development. The seed script inserts/upserts demo Shop categories, products, images, colours, and published articles.

Docker Compose is an **optional** alternative if you do not want to use an existing local PostgreSQL installation. The supported Compose file is `maz-api/docker-compose.yml`; its defaults create a database and user named `maz`, not `maz_db`. If you choose Compose, configure `DATABASE_URL` in `.env` to match its database/user/password, or override the Compose settings to use `maz_db`. Do not start the Compose database if another PostgreSQL service is already using its port.

For a deployed database, use the existing `npm run prisma:deploy` script to apply committed migrations. Seed production only if demo records are intentionally wanted.

### Frontend

In **Terminal 2**, from the repository root:

```powershell
npm install
```

For mock-only frontend development, no API variable is required. To connect the Shop and Zen article reads to the local backend, create a root `.env.local` containing:

```dotenv
VITE_API_URL=http://localhost:3000/v1
```

Then start the frontend in Terminal 2:

```powershell
npm run dev
```

The configured local Vite origin is `http://localhost:8080`. The backend in Terminal 1 must be running for API-connected Shop and Zen article reads; if it is stopped or unreachable, those requests show an error rather than silently switching to mock data. Other services continue to use their existing mocks.

In Bash, from the repository root use `cp maz-api/.env.example maz-api/.env`; if already in `maz-api`, use `cp .env.example .env`. Keep `.env` and `.env.local` private and out of Git; use the placeholders in [`maz-api/.env.example`](maz-api/.env.example) only as a local template.

## Environment variables

| Variable | Used by | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Frontend | API base URL, including `/v1`; for local development, `http://localhost:3000/v1`. |
| `NODE_ENV` | Backend | Runtime mode; use `production` for deployment. |
| `PORT` | Backend | HTTP listen port; defaults to `3000` locally and is normally supplied by the host. |
| `DATABASE_URL` | Backend/Prisma | PostgreSQL connection string. Never commit a real credential. |
| `FRONTEND_ORIGINS` | Backend | Comma-separated explicit browser origins allowed by credentialed CORS. |
| `API_PUBLIC_URL` | Backend | Public API origin used to construct absolute image URLs; required in production. |
| `PUBLIC_ASSET_DIRECTORY` | Backend, optional | Filesystem directory for the image files when the default repository-relative path is not available. |

The backend sample values are in [`maz-api/.env.example`](maz-api/.env.example). There is no root frontend `.env.example`; use the `VITE_API_URL` example above.

## Tests and checks

Run frontend commands from the repository root:

```powershell
npm run test
npm run lint
npm run build
npx tsc --noEmit
```

The root `package.json` does not define a separate TypeScript-check script; `npx tsc --noEmit` invokes the installed compiler directly.

Run backend commands from `maz-api`:

```powershell
npm run prisma:validate
npm test
npm run test:e2e
npm run typecheck
npm run build
```

The e2e suite exercises the HTTP application with a mocked Prisma provider; it is not a test against a separate PostgreSQL database. Database migrations and seeding require an accessible PostgreSQL instance.

## Screenshots

## Screenshots

The following screenshots show the MAZ prototype's main interface and user experience.

### Home and Shop

![MAZ landing page](docs/screenshots/landingpage.jpeg)

![MAZ Shop catalogue](docs/screenshots/shop.jpeg)

![Product details](docs/screenshots/Productdetails.jpeg)

### Zen Space

![Healing Out Loud](docs/screenshots/healingoutloud.jpeg)

![Grow section](docs/screenshots/grow.jpeg)

### Additional interface screens

Other captured screens include the cart, Connect, Events, Confessions, and individual product views. These are available in [`docs/screenshots/`](docs/screenshots/).

*Screenshots document the prototype interface. Refer to the feature scope and limitations above for implementation status.*

## Documentation

- [Frontend architecture](docs/ARCHITECTURE.md)
- [API integration](docs/API_INTEGRATION.md)
- [Backend specification](docs/BACKEND-PROJECT-SPEC.md)
- [Deployment guide](DEPLOYMENT.md)
- [Contribution history](CONTRIBUTIONS.md)
- [Backend setup and scope](maz-api/README.md)
- [Backend architecture and configuration](maz-api/docs/ARCHITECTURE.md)
