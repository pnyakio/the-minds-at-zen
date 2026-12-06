# BACKEND PROJECT PROMPT — MINDS AT ZEN (MAZ)

I am building a real startup product called **Minds at Zen (MAZ)**. The frontend prototype is finished.
I now need the **backend** that connects everything.

Act as an experienced senior backend engineer and software architect. I am learning software engineering
while building this startup, so explain important decisions, keep the codebase organized, and build in
small, testable stages. Do not generate one giant file or one giant module.

## 1. What already exists (the frontend)

- React 19 + TypeScript, TanStack Start / TanStack Router, TanStack Query, Tailwind CSS.
- Two connected experiences under one brand and **one shared MAZ account**:
  - **MAZ Shop** — sweatshirts, hoodies, t-shirts, tote bags; affirmation cards are **Coming Soon**.
  - **Zen Space** — Learn, Healing Out Loud, Confessions, Connect, Events, Find Help, Reflect, Grow.
  - **My MAZ / Account** — sign up, log in, forgot password, profile, settings, saved items,
    reflections, upcoming events, interests, notifications, shop orders.
- The frontend never imports mock data directly. Every read goes through a service layer:
  - `withMock(path, mockFn)` → if `VITE_API_URL` is empty it returns mock data, otherwise it calls
    `fetch(VITE_API_URL + path, { credentials: "include" })`.
  - So when the backend is ready, I set `VITE_API_URL` (e.g. `https://api.mindsatzen.com/v1`) and the
    UI starts using real data. **Response bodies must match the TypeScript types in section 6 exactly.**
- Requests use `credentials: "include"`, so authentication must use **httpOnly cookies**.
  No tokens or secrets in frontend code or localStorage.
- Spots that currently show a "coming soon / sign in to do this" prompt and must be wired later:
  save article/story/event, register for event, share a story, post a confession, contact a professional,
  add to bag (server-side cart), checkout, save reflections, settings.

## 2. Technology requirements

Use:

- **NestJS** with TypeScript (strict mode).
- **PostgreSQL**.
- **Prisma** ORM and Prisma Migrate (migrations committed to git, plus a seed script).
- `class-validator` + `class-transformer` DTOs with a global `ValidationPipe`
  (`whitelist: true, forbidNonWhitelisted: true, transform: true`).
- `@nestjs/config` with a validated env schema (fail fast on missing variables).
- `@nestjs/swagger` — OpenAPI docs at `/docs` (disabled or protected in production).
- `@nestjs/throttler` for rate limiting, `helmet`, `cookie-parser`, CORS with credentials.
- **argon2id** for password hashing.
- Jest for unit tests, Supertest for e2e tests against a separate test database.
- Docker Compose for local Postgres (and Redis only if a queue is genuinely needed).
- Structured logging (e.g. `nestjs-pino`) with request IDs. Never log passwords, tokens,
  reflections, confessions or payment details.

Do NOT:

- Use Supabase, Firebase or any backend-as-a-service.
- Change the frontend's design or rewrite the frontend.
- Put secrets in the repository (use `.env`, and commit only `.env.example`).
- Introduce heavy dependencies without explaining why.
- Invent real prices, real professional credentials or real helpline numbers.

## 3. Non-negotiable MAZ product rules

These rules already shape the frontend. The backend must **enforce** them, not just display them.

1. **Currency is Kenyan shillings (KES).** Store money as integers of whole shillings
   (`amount: 2500` = KES 2,500). Locale `en-KE`, timezone `Africa/Nairobi`.
2. **Placeholder prices.** Every price carries `isPlaceholder: boolean`. Real prices have not been supplied.
   While a product's price is a placeholder, **checkout must refuse that product** with a clear error.
   Admins mark a price as real when they set it.
3. **Affirmation cards are Coming Soon.** Any product or category with `status: "coming-soon"` /
   `comingSoon: true` can never be added to a cart, ordered or paid for — reject on the server.
4. **Browsing never requires an account.** All read-only content endpoints are public.
   Saving, registering, posting, reflections, cart sync, checkout and My MAZ require sign-in.
5. **Reflections are private.** Only the owner can ever read them. Not admins, not moderators.
   Encrypt reflection text at rest (application-level AES-256-GCM with a key from env/KMS).
   Never include reflections in analytics or logs.
6. **Confessions** can be posted **anonymously** or under the user's **MAZ nickname**.
   Anonymous means anonymous to the public: never return the author's id/nickname in public responses.
   Keep the author link internally (encrypted or in a restricted table) only for abuse handling, and
   state this in the privacy policy. All confessions and stories are **moderated before publishing**.
7. **Healing Out Loud stories** are lived experiences and lessons, not professional advice.
   Authors appear by nickname.
8. **Find Help professionals.** Profiles start as **unverified**. Only an admin can mark a profile
   verified after checking documents. Public responses always expose verification status.
   Existing demo profiles are seeded with `isDemo: true` and must never be presented as verified.
9. **Events** are either **MAZ-hosted** or **external**. External events show the organizer and link
   out (`externalUrl`); MAZ does not take registrations or payments for external events.
   MAZ-hosted events support registration, capacity and (for paid events) payment.
10. **Safety.** Wellness content involves sensitive personal data. Add a moderation queue, user reporting
    on all user-generated content, and keyword flagging for possible crisis language that routes the
    item to moderators and returns a "you're not alone — here is where to get help now" payload with
    helpline details **supplied and verified by MAZ** (store them in a config table; do not invent numbers).
11. **Kenya Data Protection Act, 2019.** Mental-health data is sensitive personal data. Collect explicit
    consent at sign-up, support data export and account deletion (`GET /me/export`, `DELETE /me`),
    keep an audit log of admin actions, and minimise what is stored.
12. Philosophy: "Discover. Reflect. Connect. Grow." Principle: "Show the path, not everything on the path."
    List endpoints return summary fields; detail endpoints return the full record.

## 4. API conventions

- Global prefix `v1`. The frontend's `VITE_API_URL` will include it (e.g. `https://api.mindsatzen.com/v1`),
  so the paths below are written **without** the prefix.
- JSON only. Dates as ISO 8601 strings. Event `date` = `YYYY-MM-DD`, `startTime`/`endTime` = `HH:mm`
  (Africa/Nairobi).
- **List endpoints return a plain JSON array** (the frontend expects arrays). For pagination, accept
  `?limit=&cursor=` and return the next cursor in an `X-Next-Cursor` response header so the body stays an array.
- Detail endpoints return the object, or **404** if not found.
- Errors: `{ "statusCode": 400, "error": "Bad Request", "code": "PRICE_IS_PLACEHOLDER", "message": "..." }`.
  Use stable `code` values the frontend can show friendly messages for.
- Public ids: use `cuid`/`uuid` strings; content that has pretty URLs also has a unique `slug`.
- Images are returned as `{ "src": "https://...absolute url...", "alt": "meaningful alt text" }`.
  Alt text is required when uploading.
- Relative-time display fields that the frontend currently expects (`postedAgo`, `lastActive`, `ago`)
  must be **computed by the server** from real timestamps (e.g. "12 min ago"), and the response should also
  include the raw ISO timestamp (`createdAt` / `lastActiveAt`) so the frontend can switch later.

## 5. Authentication and sessions

- Email + password sign-up with **email verification**, login, logout, forgot password, reset password,
  change password. (Google sign-in can be added later — design so it fits.)
- Session approach: short-lived access JWT (15 min) + rotating refresh token (30 days), **both in httpOnly,
  Secure, SameSite=Lax cookies**. Store hashed refresh tokens in a `Session` table so users can log out
  everywhere and stolen tokens can be revoked. (A simpler server-side session table is also acceptable —
  explain which you choose and why.)
- CSRF protection for cookie auth: double-submit token. `GET /auth/csrf` sets a readable `maz_csrf` cookie;
  every non-GET request must send it back in an `X-CSRF-Token` header.
- CORS: allow only the configured frontend origins (`FRONTEND_ORIGINS`, comma-separated), `credentials: true`.
- Roles: `USER`, `EDITOR` (content), `MODERATOR` (UGC queue), `ADMIN` (everything incl. verification,
  prices, refunds). Use a `RolesGuard`. Moderators and admins still cannot read reflections.
- Rate-limit login, signup, forgot-password, confession/story posting and hugs.
- Generic responses for forgot-password ("If that email exists, we've sent a link") to avoid account enumeration.

## 6. Response contract (must match the frontend types)

These are the frontend types in `src/types/index.ts`. Return exactly these shapes (extra fields are fine,
missing or renamed fields break the UI).

```ts
type ImageAsset = { src: string; alt: string };
type Tone = "olive" | "honey" | "clay" | "lagoon" | "lemon" | "espresso" | "linen";
type Price = { amount: number; currency: string /* "KES" */; isPlaceholder: boolean };

// ---------- Shop ----------
type ProductCategorySlug = "sweatshirts" | "hoodies" | "t-shirts" | "tote-bags" | "affirmation-cards";
type ProductCategory = { slug: ProductCategorySlug; name: string; tagline: string; image: ImageAsset; tone: Tone; comingSoon?: boolean };
type ProductColour = { name: string; swatch: Tone };
type Product = {
  id: string; slug: string; name: string; category: ProductCategorySlug;
  shortDescription: string; description: string; details: string[];
  price: Price; images: [ImageAsset, ...ImageAsset[]]; // at least one, first is primary
  sizes: string[]; colours: ProductColour[];
  status: "available" | "coming-soon"; featured?: boolean;
};
type CartItem = { productId: string; slug: string; name: string; image: ImageAsset; price: Price; size?: string; colour?: string; quantity: number };

// ---------- Zen Space ----------
type ArticleTopic = "Mental wellness" | "Mindfulness" | "Self-awareness" | "Relationships" | "Emotional wellbeing"
  | "Financial literacy" | "Life skills" | "Personal development" | "Everyday wellbeing";
type Article = { id: string; slug: string; title: string; excerpt: string; topic: ArticleTopic;
  kind: "Article" | "Guide" | "Resource"; readMinutes: number; author: string; publishedAt: string; image: ImageAsset; body: string[] };

type StoryFormat = "Healing Out Loud" | "I Wish I Knew…" | "What Life Taught Me";
type Story = { id: string; slug: string; title: string; intro: string; format: StoryFormat; theme: string;
  authorNickname: string; readMinutes: number; image?: ImageAsset; body: string[]; lessons: string[] };

type Confession = { id: string; text: string; postedAs: "anonymous" | "nickname"; nickname?: string;
  mood: string; hugs: number; postedAgo: string };

type CommunitySpace = { name: string; members: string /* e.g. "1.2k" */; tone: Tone }; // add id, slug, memberCount
type CommunityThread = { id: string; title: string; preview: string; space: string; replies: number; tone: Tone; lastActive: string };

type ProfessionalCategory = "Therapist" | "Counselor" | "Psychologist" | "Life coach" | "Wellness practitioner";
type Professional = { id: string; name: string; role: ProfessionalCategory; focusAreas: string[]; location: string;
  sessionModes: ("Online" | "In person")[]; languages: string[]; bio: string; image: ImageAsset;
  isDemo: boolean; /* add: */ verificationStatus: "unverified" | "pending" | "verified" };

type EventCategory = "Mental-wellness talk" | "Workshop" | "Mindfulness session" | "Psychology discussion"
  | "Self-development" | "Financial literacy" | "Relationships & family" | "Youth" | "Networking"
  | "Retreat" | "Conference" | "Charity & awareness";
type MazEvent = { id: string; title: string; category: EventCategory; host: "maz" | "external"; organizer: string;
  speaker?: string; date: string; startTime: string; endTime: string; format: "Online" | "In person"; location: string;
  cost: { free: true } | { free: false; price: Price }; summary: string; description: string[]; agenda?: string[];
  image: ImageAsset; /* add: */ externalUrl?: string; capacity?: number; spotsLeft?: number };

type ReflectionPrompt = { id: string; kind: "Daily reflection" | "Mindfulness"; prompt: string; hint?: string };
type ReflectionEntry = { id: string; date: string; prompt: string; text: string; mood: string };

type GrowTrack = { id: string; title: string; area: "Financial literacy" | "Life skills" | "Personal development"
  | "Career growth" | "Communication" | "Self-awareness" | "Relationships"; summary: string; steps: string[]; minutes: number; tone: Tone };

// ---------- Account ----------
type MazUser = { id: string; nickname: string; fullName: string; email: string; interests: string[]; joinedAt: string };
type MazNotification = { id: string; title: string; body: string; ago: string; read: boolean };
type Order = { id: string; placedAt: string; status: "Processing" | "Shipped" | "Delivered"; items: { name: string; quantity: number }[]; total: Price };
// GET /me/saved returns: { articles: string[] /* slugs */; stories: string[] /* slugs */; events: string[] /* ids */ }
```

Notes:
- Internal order statuses can be richer (see schema). Map them to the three display values above, and also return
  `rawStatus` so the frontend can show "Awaiting payment", "Cancelled" etc. later.
- `Article.body`, `Story.body`, `MazEvent.description` are arrays of paragraphs. Store them as text arrays or
  structured JSON — never raw HTML from users.

## 7. Endpoints

### 7.1 Endpoints the frontend already calls (Phase 1–2 — highest priority)

| Method | Path | Auth | Returns |
| --- | --- | --- | --- |
| GET | `/shop/categories` | public | `ProductCategory[]` |
| GET | `/shop/products?category=:slug` | public | `Product[]` (category optional) |
| GET | `/shop/products/:slug` | public | `Product` / 404 |
| GET | `/zen/articles` · `/zen/articles/:slug` | public | `Article[]` · `Article` |
| GET | `/zen/stories` · `/zen/stories/:slug` | public | `Story[]` · `Story` (published only) |
| GET | `/zen/confessions` | public | `Confession[]` (approved only, newest first) |
| GET | `/zen/community/spaces` | public | `CommunitySpace[]` |
| GET | `/zen/community/threads` | public | `CommunityThread[]` |
| GET | `/zen/professionals` · `/zen/professionals/:id` | public | `Professional[]` · `Professional` |
| GET | `/zen/events` · `/zen/events/:id` | public | `MazEvent[]` sorted by date ascending · `MazEvent` |
| GET | `/zen/reflect/prompts` | public | `ReflectionPrompt[]` |
| GET | `/zen/grow/tracks` | public | `GrowTrack[]` |
| GET | `/me` | user | `MazUser` (401 if signed out) |
| GET | `/me/saved` | user | `{ articles, stories, events }` |
| GET | `/me/reflections` | user (owner only) | `ReflectionEntry[]` |
| GET | `/me/notifications` | user | `MazNotification[]` |
| GET | `/me/orders` | user | `Order[]` |

Useful filters (optional query params): articles `?topic=&kind=&q=`, stories `?format=&theme=`,
events `?category=&host=maz|external&format=&from=&to=&free=true`, professionals `?role=&location=&mode=&language=&focus=`.

### 7.2 Auth

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/auth/csrf` | Sets CSRF cookie |
| POST | `/auth/signup` | `{ fullName, nickname, email, password, interests?, acceptedTerms: true, acceptedPrivacy: true }` — nickname unique; sends verification email |
| POST | `/auth/verify-email` | `{ token }` |
| POST | `/auth/login` | `{ email, password }` → sets cookies, returns `MazUser` |
| POST | `/auth/refresh` | Rotates refresh token |
| POST | `/auth/logout` | Clears cookies, revokes session |
| POST | `/auth/logout-all` | Revokes every session |
| POST | `/auth/forgot-password` | Always 204 |
| POST | `/auth/reset-password` | `{ token, newPassword }` — single-use, 1-hour expiry |
| POST | `/auth/change-password` | user |

### 7.3 My MAZ, profile and settings (user)

| Method | Path | Notes |
| --- | --- | --- |
| PATCH | `/me` | `{ fullName?, nickname?, interests? }` |
| GET / PATCH | `/me/settings` | `{ theme: "light"\|"dark"\|"system", notifications: { email, events, orders, community }, privacy: { defaultConfessionMode: "anonymous"\|"nickname", showNicknameOnStories: boolean } }` |
| POST | `/me/saved` | `{ type: "article"\|"story"\|"event", id }` — idempotent |
| DELETE | `/me/saved/:type/:id` | |
| GET | `/me/events` | Upcoming MAZ events I registered for |
| POST | `/me/reflections` | `{ promptId?, prompt, text, mood }` → `ReflectionEntry` |
| PATCH / DELETE | `/me/reflections/:id` | Owner only |
| PATCH | `/me/notifications/:id/read` · POST `/me/notifications/read-all` | |
| GET | `/me/export` | All my data as JSON (Data Protection Act) |
| DELETE | `/me` | Delete account: anonymise public posts, delete reflections, keep orders as required by tax law |

### 7.4 Shop and checkout

| Method | Path | Auth | Notes |
| --- | --- | --- | --- |
| GET | `/shop/cart` | user | `CartItem[]` |
| PUT | `/shop/cart` | user | Replace cart with the browser bag after login (merge rules below) |
| POST | `/shop/cart/items` | user | `{ productId, size?, colour?, quantity }` |
| PATCH / DELETE | `/shop/cart/items/:key` | user | key = `productId|size|colour` (same as frontend `lineKey`) |
| POST | `/shop/checkout/quote` | user | Recomputes subtotal, delivery fee, total from the database |
| POST | `/shop/checkout` | user | `{ shippingAddress, deliveryMethod, paymentMethod: "mpesa"\|"card", phone? }` → creates order `PENDING_PAYMENT`, starts payment, returns `{ orderId, payment: { status, instructions } }` |
| GET | `/shop/orders/:id` | owner | Order detail incl. payment status (frontend polls after M-Pesa prompt) |
| POST | `/payments/mpesa/callback` | provider | Daraja STK callback (see 8.3) |
| POST | `/payments/card/webhook` | provider | Card provider webhook, signature-verified |

Cart rules (mirror the frontend's tested `cart-logic.ts`):
- Same product + size + colour = one line; quantities add up. Quantity 1–10 per line.
- Size is required when the product has sizes; colour required when it has colours; both must be valid options.
- Coming-soon products → `409 PRODUCT_COMING_SOON`. Placeholder price at checkout → `409 PRICE_IS_PLACEHOLDER`.
- **Never trust prices from the client.** Prices, totals and stock are always read from the database at checkout.
- On login, merge the browser bag into the server cart (sum quantities, cap at 10, drop invalid lines and report them).

### 7.5 Zen Space interactions

| Method | Path | Auth | Notes |
| --- | --- | --- | --- |
| POST | `/zen/stories` | user | `{ title, intro, format, theme, body: string[], lessons: string[] }` → status `PENDING_REVIEW` |
| GET | `/me/stories` | user | My submissions with status |
| POST | `/zen/confessions` | user | `{ text (max 1000), mood, postedAs }` → `PENDING_REVIEW` |
| POST / DELETE | `/zen/confessions/:id/hug` | user | One hug per user per confession |
| GET | `/zen/community/spaces/:slug` | public | Space + threads |
| POST / DELETE | `/zen/community/spaces/:slug/join` | user | |
| GET | `/zen/community/threads/:id` | public | Thread + replies |
| POST | `/zen/community/threads` | user | `{ spaceSlug, title, body }` |
| POST | `/zen/community/threads/:id/replies` | user | `{ body }` |
| POST | `/zen/events/:id/register` | user | MAZ-hosted only. Free → confirmed. Paid → payment like checkout. Full → waitlist. External → `409 EXTERNAL_EVENT` |
| DELETE | `/zen/events/:id/register` | user | Cancel |
| POST | `/zen/professionals/:id/contact` | user | Sends an enquiry email to the professional (verified profiles only); no medical details stored beyond the message |
| POST | `/professionals/apply` | user | Professional applies to be listed (documents to private storage) |
| POST | `/reports` | user | `{ targetType, targetId, reason, details? }` for any user-generated content |
| GET | `/zen/support-resources` | public | Helplines and crisis resources from config |

### 7.6 Admin and moderation (EDITOR / MODERATOR / ADMIN)

- `/admin/products`, `/admin/categories` — CRUD, image upload, set real price (flips `isPlaceholder` to false),
  change status (e.g. release affirmation cards), stock per variant.
- `/admin/articles`, `/admin/grow-tracks`, `/admin/reflection-prompts`, `/admin/events` — CRUD with draft/published.
- `/admin/moderation` — queue of stories, confessions, threads, replies and reports;
  approve / reject (with reason sent to author) / remove; crisis-flagged items first.
- `/admin/professionals` — review applications, set `verificationStatus`, record what was checked.
- `/admin/orders` — list, update fulfilment status, refunds.
- `/admin/events/:id/registrations` — attendee list and CSV export.
- `/admin/support-resources` — manage helplines.
- `POST /admin/uploads` — signed upload to object storage; validate type and size; require alt text.
- Every admin action is written to `AuditLog`.

## 8. Integrations

### 8.1 Email
Transactional email through a provider adapter (e.g. Resend, Postmark or AWS SES — recommend one and explain).
Templates: verify email, reset password, order confirmation, payment received, order shipped, event registration,
event reminder (24 h before), story/confession approved or rejected, professional enquiry.

### 8.2 File storage
S3-compatible object storage (e.g. Cloudflare R2 or AWS S3) with a CDN URL. Public bucket for content images,
**private** bucket for professional verification documents (signed URLs, admin only).

### 8.3 Payments (Kenya)
Build a `PaymentProvider` interface so providers can be swapped.
- **M-Pesa (primary):** Safaricom Daraja **Lipa Na M-Pesa Online (STK Push)**. Flow: checkout → STK push to the
  customer's phone → Daraja calls `/payments/mpesa/callback` → **confirm with the STK Query API** before marking
  paid (callbacks are not signed) → order `PAID` → email. Make callback handling idempotent (store
  `CheckoutRequestID`, ignore duplicates). Normalise phone numbers to `2547XXXXXXXX` / `2541XXXXXXXX`.
  Use the sandbox until go-live.
- **Cards (secondary):** a KES-supporting provider such as Paystack, Pesapal or Flutterwave — recommend one,
  verify webhook signatures.
- Amounts are whole KES integers. Store every payment attempt and raw provider response (minus secrets).
- Unpaid orders expire after 30 minutes and release stock.

### 8.4 Scheduled jobs
`@nestjs/schedule` for: expiring unpaid orders, event reminders, cleaning expired tokens/sessions,
recomputing community member counts. Use a queue (BullMQ + Redis) only if email volume requires it.

## 9. Data model (Prisma — starting point, refine and explain changes)

```prisma
enum Role { USER EDITOR MODERATOR ADMIN }
enum Tone { olive honey clay lagoon lemon espresso linen }
enum ContentStatus { DRAFT PENDING_REVIEW PUBLISHED REJECTED REMOVED }
enum ProductStatus { AVAILABLE COMING_SOON ARCHIVED }
enum OrderStatus { PENDING_PAYMENT PAID PROCESSING SHIPPED DELIVERED CANCELLED REFUNDED EXPIRED }
enum PaymentStatus { INITIATED PENDING SUCCEEDED FAILED CANCELLED }
enum EventHost { MAZ EXTERNAL }
enum RegistrationStatus { CONFIRMED WAITLISTED CANCELLED PENDING_PAYMENT }
enum VerificationStatus { UNVERIFIED PENDING VERIFIED REJECTED }
enum SavedType { ARTICLE STORY EVENT }

model User {
  id            String   @id @default(cuid())
  email         String   @unique
  emailVerified DateTime?
  passwordHash  String
  fullName      String
  nickname      String   @unique
  interests     String[]
  role          Role     @default(USER)
  consentAt     DateTime
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  deletedAt     DateTime?
  settings      UserSettings?
  sessions      Session[]
  reflections   ReflectionEntry[]
  saved         SavedItem[]
  notifications Notification[]
  orders        Order[]
  cart          Cart?
  stories       Story[]
  confessions   Confession[]
  registrations EventRegistration[]
}

model Session { id String @id @default(cuid()) userId String  refreshTokenHash String  userAgent String?  ip String?  expiresAt DateTime  revokedAt DateTime?  createdAt DateTime @default(now())  user User @relation(fields: [userId], references: [id], onDelete: Cascade) }
model AuthToken { id String @id @default(cuid()) userId String  type String /* VERIFY_EMAIL | RESET_PASSWORD */  tokenHash String @unique  expiresAt DateTime  usedAt DateTime? }
model UserSettings { userId String @id  theme String @default("system")  notifications Json  privacy Json  user User @relation(fields: [userId], references: [id], onDelete: Cascade) }

// ---------- Shop ----------
model ProductCategory { slug String @id  name String  tagline String  imageSrc String  imageAlt String  tone Tone  comingSoon Boolean @default(false)  sortOrder Int @default(0)  products Product[] }
model Product {
  id String @id @default(cuid())
  slug String @unique
  name String
  categorySlug String
  shortDescription String
  description String
  details String[]
  priceAmount Int            // whole KES
  currency String @default("KES")
  priceIsPlaceholder Boolean @default(true)
  status ProductStatus @default(AVAILABLE)
  featured Boolean @default(false)
  category ProductCategory @relation(fields: [categorySlug], references: [slug])
  images ProductImage[]
  colours ProductColour[]
  variants ProductVariant[]   // size x colour, with sku + stock; `sizes` in the API = distinct sizes
}
model ProductImage { id String @id @default(cuid()) productId String  src String  alt String  position Int  product Product @relation(fields: [productId], references: [id], onDelete: Cascade) }
model ProductColour { id String @id @default(cuid()) productId String  name String  swatch Tone  product Product @relation(fields: [productId], references: [id], onDelete: Cascade) }
model ProductVariant { id String @id @default(cuid()) productId String  size String?  colour String?  sku String @unique  stock Int @default(0)  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)  @@unique([productId, size, colour]) }
model Cart { id String @id @default(cuid()) userId String @unique  items CartItem[]  updatedAt DateTime @updatedAt  user User @relation(fields: [userId], references: [id], onDelete: Cascade) }
model CartItem { id String @id @default(cuid()) cartId String  productId String  size String?  colour String?  quantity Int  cart Cart @relation(fields: [cartId], references: [id], onDelete: Cascade)  @@unique([cartId, productId, size, colour]) }
model Order { id String @id @default(cuid()) number String @unique /* MAZ-2026-000123 */  userId String  status OrderStatus @default(PENDING_PAYMENT)  subtotal Int  deliveryFee Int  total Int  currency String @default("KES")  shippingAddress Json  deliveryMethod String  placedAt DateTime @default(now())  expiresAt DateTime?  items OrderItem[]  payments Payment[]  user User @relation(fields: [userId], references: [id]) }
model OrderItem { id String @id @default(cuid()) orderId String  productId String  name String  size String?  colour String?  unitPrice Int  quantity Int  order Order @relation(fields: [orderId], references: [id], onDelete: Cascade) }
model Payment { id String @id @default(cuid()) orderId String?  registrationId String?  provider String /* mpesa | card */  providerRef String? @unique  amount Int  currency String @default("KES")  phone String?  status PaymentStatus  raw Json?  createdAt DateTime @default(now())  order Order? @relation(fields: [orderId], references: [id]) }

// ---------- Zen Space ----------
model Article { id String @id @default(cuid()) slug String @unique  title String  excerpt String  topic String  kind String  readMinutes Int  author String  imageSrc String  imageAlt String  body String[]  status ContentStatus @default(DRAFT)  publishedAt DateTime? }
model Story { id String @id @default(cuid()) slug String @unique  authorId String  title String  intro String  format String  theme String  body String[]  lessons String[]  imageSrc String?  imageAlt String?  status ContentStatus @default(PENDING_REVIEW)  crisisFlag Boolean @default(false)  rejectionReason String?  publishedAt DateTime?  createdAt DateTime @default(now())  author User @relation(fields: [authorId], references: [id]) }
model Confession { id String @id @default(cuid()) authorId String  text String  mood String  postedAs String /* anonymous | nickname */  status ContentStatus @default(PENDING_REVIEW)  crisisFlag Boolean @default(false)  createdAt DateTime @default(now())  author User @relation(fields: [authorId], references: [id])  hugs ConfessionHug[] }
model ConfessionHug { confessionId String  userId String  createdAt DateTime @default(now())  confession Confession @relation(fields: [confessionId], references: [id], onDelete: Cascade)  @@id([confessionId, userId]) }
model CommunitySpace { id String @id @default(cuid()) slug String @unique  name String  description String?  tone Tone  memberCount Int @default(0)  threads Thread[]  members SpaceMembership[] }
model SpaceMembership { spaceId String  userId String  joinedAt DateTime @default(now())  space CommunitySpace @relation(fields: [spaceId], references: [id], onDelete: Cascade)  @@id([spaceId, userId]) }
model Thread { id String @id @default(cuid()) spaceId String  authorId String  title String  body String  tone Tone  status ContentStatus @default(PUBLISHED)  replyCount Int @default(0)  lastActiveAt DateTime @default(now())  createdAt DateTime @default(now())  space CommunitySpace @relation(fields: [spaceId], references: [id])  replies Reply[] }
model Reply { id String @id @default(cuid()) threadId String  authorId String  body String  status ContentStatus @default(PUBLISHED)  createdAt DateTime @default(now())  thread Thread @relation(fields: [threadId], references: [id], onDelete: Cascade) }
model Professional { id String @id @default(cuid()) userId String? @unique  name String  role String  focusAreas String[]  location String  sessionModes String[]  languages String[]  bio String  imageSrc String  imageAlt String  email String?  isDemo Boolean @default(false)  verificationStatus VerificationStatus @default(UNVERIFIED)  verificationNotes String?  verifiedAt DateTime?  verifiedById String?  published Boolean @default(false) }
model Event { id String @id @default(cuid()) title String  category String  host EventHost  organizer String  speaker String?  date DateTime @db.Date  startTime String  endTime String  format String  location String  isFree Boolean  priceAmount Int?  priceIsPlaceholder Boolean @default(true)  summary String  description String[]  agenda String[]  imageSrc String  imageAlt String  externalUrl String?  capacity Int?  status ContentStatus @default(DRAFT)  registrations EventRegistration[] }
model EventRegistration { id String @id @default(cuid()) eventId String  userId String  status RegistrationStatus  createdAt DateTime @default(now())  event Event @relation(fields: [eventId], references: [id])  user User @relation(fields: [userId], references: [id])  @@unique([eventId, userId]) }
model ReflectionPrompt { id String @id @default(cuid()) kind String  prompt String  hint String?  active Boolean @default(true) }
model ReflectionEntry { id String @id @default(cuid()) userId String  promptId String?  promptText String  textEncrypted Bytes  iv Bytes  mood String  createdAt DateTime @default(now())  user User @relation(fields: [userId], references: [id], onDelete: Cascade) }
model GrowTrack { id String @id @default(cuid()) title String  area String  summary String  steps String[]  minutes Int  tone Tone  published Boolean @default(true) }
model SavedItem { userId String  type SavedType  targetId String  createdAt DateTime @default(now())  user User @relation(fields: [userId], references: [id], onDelete: Cascade)  @@id([userId, type, targetId]) }
model Notification { id String @id @default(cuid()) userId String  title String  body String  link String?  readAt DateTime?  createdAt DateTime @default(now())  user User @relation(fields: [userId], references: [id], onDelete: Cascade) }
model Report { id String @id @default(cuid()) reporterId String  targetType String  targetId String  reason String  details String?  status String @default("OPEN")  createdAt DateTime @default(now()) }
model SupportResource { id String @id @default(cuid()) name String  description String  phone String?  url String?  availability String?  sortOrder Int @default(0)  active Boolean @default(true) }
model AuditLog { id String @id @default(cuid()) actorId String  action String  targetType String  targetId String  meta Json?  createdAt DateTime @default(now()) }
```

Indexes to add: published content by date, events by `date`, products by `categorySlug`, threads by `spaceId, lastActiveAt`.

## 10. Project structure

```text
maz-api/
  prisma/
    schema.prisma
    migrations/
    seed.ts                 # seeds the same content as the frontend mocks
  src/
    main.ts                 # helmet, cookies, CORS, prefix v1, ValidationPipe, Swagger
    app.module.ts
    config/                 # env schema + typed config
    common/                 # guards (auth, roles, csrf), decorators, filters, interceptors, pipes, utils (relative time, money)
    prisma/                 # PrismaService
    modules/
      auth/  users/  settings/
      shop/  cart/  orders/  payments/ (mpesa, card adapters)
      articles/  stories/  confessions/  community/
      professionals/  events/  reflect/  grow/
      saved/  notifications/  moderation/  reports/  support-resources/
      uploads/  mail/  audit/  admin/
  test/                     # e2e
  docker-compose.yml
  .env.example
  README.md
  docs/ARCHITECTURE.md, docs/API.md
```

Each module: `*.module.ts`, `*.controller.ts`, `*.service.ts`, `dto/`, `*.mapper.ts` (database row → frontend type),
`*.spec.ts`. Keep business rules (cart, pricing, checkout guards, event capacity) in pure, unit-tested functions.

## 11. Seed data

Port the frontend mock data (`src/mocks/*.ts`: shop, articles, stories, confessions, community spaces and threads,
professionals, events, reflection prompts, grow tracks, demo account) into `prisma/seed.ts` so that switching
`VITE_API_URL` shows the same content. All seeded prices keep `isPlaceholder: true`; all seeded professionals keep
`isDemo: true` and `UNVERIFIED`; affirmation cards stay `COMING_SOON`. Upload seed images to storage or serve them
from a `/static` folder with absolute URLs. Add an admin user from env (`SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`).

## 12. Environment variables (`.env.example`)

```text
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://maz:maz@localhost:5432/maz
FRONTEND_ORIGINS=http://localhost:8080,https://mindsatzen.com
COOKIE_DOMAIN=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
REFLECTION_ENCRYPTION_KEY=          # 32-byte base64
MAIL_PROVIDER_API_KEY=
MAIL_FROM="Minds at Zen <hello@mindsatzen.com>"
STORAGE_ENDPOINT=
STORAGE_BUCKET_PUBLIC=
STORAGE_BUCKET_PRIVATE=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
STORAGE_PUBLIC_URL=
MPESA_ENV=sandbox
MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_SHORTCODE=
MPESA_PASSKEY=
MPESA_CALLBACK_URL=https://api.mindsatzen.com/v1/payments/mpesa/callback
CARD_PROVIDER_SECRET_KEY=
CARD_WEBHOOK_SECRET=
DELIVERY_FEE_KES=                   # placeholder until confirmed
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=
```

## 13. Build in stages (each stage: code + tests + docs, then stop for my review)

**Stage 0 — Foundation.** NestJS project, config validation, Prisma, Docker Postgres, health check `GET /health`,
global pipes/filters, logging, CORS, helmet, Swagger, CI (lint, typecheck, test).
*Done when:* `docker compose up` + `npm run start:dev` serves `/v1/health` and `/docs`.

**Stage 1 — Public read API.** Schema for shop + Zen content, seed from mocks, all public GET endpoints in 7.1 with
mappers that output the exact frontend types.
*Done when:* I set `VITE_API_URL` in the frontend and every public page looks the same as with mocks.
Add e2e contract tests that check every list/detail response shape.

**Stage 2 — Accounts.** Auth (7.2), CSRF, sessions, `/me`, profile, settings, email verification and reset with the mail adapter.
*Done when:* I can sign up, verify, log in, refresh, log out and reset my password from the frontend.

**Stage 3 — My MAZ.** Saved items, encrypted private reflections, notifications, data export, account deletion.
*Done when:* reflections are unreadable in the database and only the owner can fetch them (tested).

**Stage 4 — Commerce.** Server cart + merge, checkout quote, orders, M-Pesa STK Push (sandbox) and card adapter,
order emails, stock and expiry jobs.
*Done when:* tests prove coming-soon and placeholder-price products cannot be bought and prices are recomputed server-side.

**Stage 5 — Community and safety.** Story and confession submissions, hugs, spaces, threads, replies, reports,
crisis flagging, moderation queue, support resources.
*Done when:* nothing user-submitted is public before approval, and anonymous confessions never leak the author.

**Stage 6 — Events.** MAZ-hosted registration, capacity, waitlist, paid registration, reminders; external events link out.

**Stage 7 — Professionals and admin.** Professional applications, verification workflow, private documents,
admin CRUD for all content, uploads, audit log.

**Stage 8 — Production readiness.** Deploy (recommend a host such as Railway, Render or Fly.io plus managed Postgres,
explain trade-offs), backups, migrations on deploy, monitoring/error tracking, HTTPS-only cookies,
`api.` subdomain on the same site as the frontend so SameSite cookies work, load test the hot read endpoints, security review.

## 14. Frontend changes I will need afterwards

List these clearly when each stage is done so I can apply them in the frontend:

1. Set `VITE_API_URL`.
2. Treat a 404 from detail endpoints as "not found" (the mock currently returns `null`).
3. Fetch `/auth/csrf` once and send `X-CSRF-Token` on non-GET requests; on 401 call `/auth/refresh` once and retry.
4. Auth state from `GET /me`; protect My MAZ pages; replace the "sign in to do this" prompts with real calls.
5. Replace the browser-only bag with the server cart after login (merge first).
6. Real checkout with M-Pesa phone prompt and order-status polling.
7. Real forms for stories, confessions, threads, reflections, event registration, professional contact, settings.
8. Extra fields: `verificationStatus` on professionals, `externalUrl`/`spotsLeft` on events, `rawStatus` on orders.

## 15. Open decisions — ask me before assuming

- Real product prices, delivery fees and delivery areas in Kenya (currently placeholders).
- Which card payment provider, and the M-Pesa till/paybill to use.
- Email provider and sending domain.
- Hosting provider and budget.
- Which verified Kenyan helplines and crisis resources to show.
- Whether community threads also need pre-moderation or post-moderation only.
- Whether professionals pay to be listed, and what documents MAZ checks for verification.
- Refund and cancellation policy for orders and paid events.

## 16. How I want you to work

- First, review this prompt and propose: the module breakdown, the final Prisma schema, the auth approach,
  and anything conflicting or missing. Wait for my approval.
- Then build stage by stage. After each stage, give me: what was built, how to run it, how to test it,
  and what frontend change (if any) is needed.
- Explain decisions in plain language — I am learning.
- Do not silently add dependencies. Do not rewrite working code unnecessarily.
- Write tests for every business rule in section 3.

The final result should be a secure, well-organized, production-ready API that the existing MAZ frontend can switch
to by changing one environment variable — not a generic CRUD template.
