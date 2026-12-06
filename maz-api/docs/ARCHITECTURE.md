# Stage 1 architecture

`src/main.ts` is the HTTP composition root: it reads validated configuration,
sets security headers and credentialed CORS, installs the `/v1` prefix,
validation and exception handling, and registers the non-production OpenAPI
UI. It also exposes the existing frontend image files under `/assets/images`
so API response image URLs are absolute and usable in local development.
`AppModule` loads global configuration and Pino request logging.

The public feature slice consists of Shop categories/products and published Zen
articles. Prisma stores those domain records and their response data, including
placeholder pricing and publication state. Read mappers create frontend-shaped
responses and absolute image URLs. Compose provides a local PostgreSQL instance
with a persistent named volume and readiness check.

## Configuration contract

| Variable                 | Purpose                                                   | Local example                                 |
| ------------------------ | --------------------------------------------------------- | --------------------------------------------- |
| `NODE_ENV`               | Runtime environment                                       | `development`                                 |
| `PORT`                   | HTTP listen port                                          | `3000`                                        |
| `DATABASE_URL`           | Prisma PostgreSQL connection URL                          | Local placeholder in `.env.example`           |
| `FRONTEND_ORIGINS`       | Comma-separated explicit browser origins                  | `http://localhost:5173,http://localhost:8080` |
| `API_PUBLIC_URL`         | Public origin used for absolute image links               | `http://localhost:3000`                       |
| `PUBLIC_ASSET_DIRECTORY` | Optional directory for image files when hosted separately | `../src/assets/images`                        |

`FRONTEND_ORIGINS` rejects wildcard entries, paths, credentials, and protocols
other than HTTP(S). In production use only the trusted frontend origins and
provide real secrets/credentials through the deployment platform.

## Remaining work

No auth, payment, email, upload, checkout, or user-generated-content modules
exist yet. The local image route reads the frontend repository's existing image
directory; a standalone deployment must provide those files through
`PUBLIC_ASSET_DIRECTORY` or move them to an approved public asset host.
`API_PUBLIC_URL` must be set to the API's public origin in production.
Public image responses explicitly allow cross-origin embedding so the separate
frontend can display them. PostgreSQL connectivity must be checked separately;
`/v1/health` only reports that the HTTP process is running.
