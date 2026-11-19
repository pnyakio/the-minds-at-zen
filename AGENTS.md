<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (MAZ)

- Frontend-only prototype; the backend will be a separate NestJS REST API. Do not add Lovable Cloud/Supabase or another backend — the owner builds it separately.
- UI reads data only through `src/services/api/*` (via `withMock`) and `src/services/queries.ts`; mock data lives in `src/mocks/`. Keeps a one-line switch to the real API.
- All images are registered in `src/assets/images/index.ts` and referenced by key — so placeholders can be swapped in one place.
- Domain types live in `src/types/index.ts` and should mirror backend DTOs.
- Cart rules are pure functions in `src/lib/cart/cart-logic.ts` (tested); React state wraps them.
- Colours only via design tokens in `src/styles.css`; content "tones" map to classes in `src/lib/tone.ts`.
- 3D is CSS-only (`components/brand`), gated by `usePointerTilt` for reduced motion/touch — avoids heavy WebGL deps.
- Pages load data with route `loader` + `ensureQueryData`, components with `useSuspenseQuery`.
- Architecture and API contract are documented in `docs/`; update them when structure changes.
- Never name route files with `.stories.` in them: the preview bundler skips them like Storybook files (Healing Out Loud lives at `/zen/healing-out-loud`).
