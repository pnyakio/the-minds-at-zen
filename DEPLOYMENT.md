# MAZ deployment guide

This guide documents the deployed frontend/API pair and the verified Render service settings supplied by the project owner. The live endpoints were checked on 6 December 2026. The production database URL is a secret and is intentionally not reproduced here.

## Public deployment

- **Frontend (Lovable):** [https://the-minds-at-zen.lovable.app](https://the-minds-at-zen.lovable.app)
- **Backend (Render):** [https://maz-api-v38d.onrender.com](https://maz-api-v38d.onrender.com)
- **API health:** [https://maz-api-v38d.onrender.com/v1/health](https://maz-api-v38d.onrender.com/v1/health)

The frontend returned its MAZ page, and the health, Shop categories, and Zen article-list endpoints returned responses when checked. The health endpoint reports the HTTP process only; use the data endpoints as additional smoke checks.

## Frontend deployment through Lovable

1. Open the existing Minds at Zen project in Lovable and publish the frontend.
2. Set the build-time environment variable:

   ```text
   VITE_API_URL=https://maz-api-v38d.onrender.com/v1
   ```

3. Publish/rebuild after changing the variable. It is a public API base URL, not a secret.
4. The backend must allow the browser origin `https://the-minds-at-zen.lovable.app` in `FRONTEND_ORIGINS`.

Only the Shop category/product reads and Zen article list/detail reads currently opt into the API. Other UI areas continue to use local mocks.

## Backend deployment through Render

The deployed Render web service is named `maz-api`. Its current settings are:

| Render setting | Value |
| --- | --- |
| Runtime | Node |
| Root Directory | `maz-api` |
| Build Command | `npm install && npx prisma generate && npm run build` |
| Start Command | `npm run prisma:deploy && node dist/src/main.js` |
| Health-check path | `/v1/health` |

The Start Command applies any pending Prisma migrations before launching the built NestJS application. This is the working migration mechanism for the deployed Free service; do not configure or rely on a pre-deploy command.

The verified Render environment configuration is:

| Variable | Production value / purpose |
| --- | --- |
| `NODE_ENV` | `production` |
| `API_PUBLIC_URL` | `https://maz-api-v38d.onrender.com` (origin only; no `/v1`). |
| `FRONTEND_ORIGINS` | `http://localhost:5173,http://localhost:8080,https://the-minds-at-zen.lovable.app` |
| `DATABASE_URL` | Render PostgreSQL internal connection URL. The credential-bearing value is not documented. |

`maz-api/.env.example` contains local placeholders, not production credentials. Environment values belong in Render's environment settings, not Git. The configured CORS value includes both localhost development origins and the deployed Lovable origin; restrict it to only required origins if local browser access is no longer needed.

### Database migrations and seed data

Committed Prisma migrations run automatically through `npm run prisma:deploy` in the verified Start Command, before the API process starts. The schema and migration files must therefore be included in the deployment commit. This command applies pending migrations; it does not create new migration files.

Production was seeded separately. `npm run prisma:seed` is **not** part of the Render Build or Start Command and should not run automatically during normal deployments. It inserts/upserts demo Shop categories, products, images, colours, and published articles. Only run it again as an explicit data operation when the target database is intended to receive those sample records.

### Static images

The API code defaults to resolving image files from `../src/assets/images` relative to its working directory. With Render's Root Directory set to `maz-api`, do not assume files outside that service root are available solely because they exist in the repository. During this audit, the representative product image `/assets/images/shop/hoodie-olive.jpg` and article image `/assets/images/zen/learn-mindfulness.jpg` both returned HTTP 200 with `image/jpeg`. This verifies those two paths only, not every asset. Check other image URLs returned by the API before claiming the full image set is available. `PUBLIC_ASSET_DIRECTORY` can point to an image directory available to the service, if needed.

## Render free-tier considerations

Render's [current free-plan documentation](https://render.com/docs/free) states that free web services spin down after 15 minutes without inbound traffic and can take about a minute to start again. Free services have an ephemeral filesystem, so they are not suitable for user-uploaded files or durable local storage.

If using **Render Free Postgres**, its current documented limits include 1 GB of storage, no backups, and expiration 30 days after creation. Upgrade it or use a database plan/provider with appropriate retention before relying on it for durable data. Check Render's [plan documentation](https://render.com/docs/free) again before submission because provider limits can change. Lovable plan limits and publishing options depend on the account; confirm them in the project dashboard.

## Verification

Check the health endpoint:

```powershell
curl.exe -i https://maz-api-v38d.onrender.com/v1/health
```

Expected: HTTP 200 and JSON with `"status":"ok"`. This does not independently verify PostgreSQL.

Check endpoints that exercise public data reads:

```powershell
curl.exe -i https://maz-api-v38d.onrender.com/v1/shop/categories
curl.exe -i https://maz-api-v38d.onrender.com/v1/shop/products
curl.exe -i https://maz-api-v38d.onrender.com/v1/zen/articles
```

Expected: HTTP 200 and JSON arrays. Also open the frontend and verify a product and article detail page. In browser developer tools, confirm requests go to the deployed API and that the browser accepts the CORS response for the Lovable origin. Test an image URL returned in an API response.

## Troubleshooting

| Symptom | Checks |
| --- | --- |
| Slow first request or temporary loading page | A free Render service may have spun down while idle. Wait for it to start; expect a cold start. |
| Browser reports a CORS error | Set `FRONTEND_ORIGINS` to the exact deployed frontend origin, including `https://` and excluding paths. Redeploy/restart the API after changing it. |
| Frontend still shows mock content | Verify the Lovable build environment has `VITE_API_URL` ending in `/v1`, then rebuild. Only the opted-in Shop and article services use the API. |
| Health works but Shop/articles return server errors | Health is process-only. Check Render logs, `DATABASE_URL`, network/SSL requirements, and whether `prisma migrate deploy` completed. |
| API returns image URLs but images fail | Check the requested asset URL directly. The Render service uses `maz-api` as its Root Directory, so confirm the file is available within the deployed service and configure `PUBLIC_ASSET_DIRECTORY` if necessary. Only the representative Shop and Zen image paths listed above were tested. `API_PUBLIC_URL` must be the API origin. |
| Prisma client or schema errors during build | Run `npm run prisma:generate` in `maz-api` as part of the build and confirm the migration/schema files were committed. |
