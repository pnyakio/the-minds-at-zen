/**
 * Domain types shared by mock data, the API service layer and UI components.
 * When the NestJS backend exists, these should mirror its DTOs (or be generated from them).
 */

export type ImageAsset = {
  src: string;
  alt: string;
};

/* ---------- Shop ---------- */

export type ProductCategorySlug = "sweatshirts" | "hoodies" | "t-shirts" | "tote-bags" | "affirmation-cards";

export type ProductCategory = {
  slug: ProductCategorySlug;
  name: string;
  tagline: string;
  image: ImageAsset;
  tone: Tone;
  comingSoon?: boolean;
};

/** Money is stored in minor-free whole units (e.g. KES 2500). */
export type Price = {
  amount: number;
  currency: string;
  /** True until real pricing is supplied. UI must always flag placeholder prices. */
  isPlaceholder: boolean;
};

export type ProductColour = { name: string; swatch: Tone };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  shortDescription: string;
  description: string;
  details: string[];
  price: Price;
  /** At least one image is required; the first is the primary photo. */
  images: [ImageAsset, ...ImageAsset[]];
  sizes: string[];
  colours: ProductColour[];
  status: "available" | "coming-soon";
  featured?: boolean;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: ImageAsset;
  price: Price;
  size?: string | undefined;
  colour?: string | undefined;
  quantity: number;
};

/* ---------- Zen Space ---------- */

/** Named colour moods used to vary cards without hardcoding colours. */
export type Tone = "olive" | "honey" | "clay" | "lagoon" | "lemon" | "espresso" | "linen";

export type ArticleTopic =
  | "Mental wellness"
  | "Mindfulness"
  | "Self-awareness"
  | "Relationships"
  | "Emotional wellbeing"
  | "Financial literacy"
  | "Life skills"
  | "Personal development"
  | "Everyday wellbeing";

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  topic: ArticleTopic;
  kind: "Article" | "Guide" | "Resource";
  readMinutes: number;
  author: string;
  publishedAt: string;
  image: ImageAsset;
  body: string[];
};

export type StoryFormat = "Healing Out Loud" | "I Wish I Knew…" | "What Life Taught Me";

export type Story = {
  id: string;
  slug: string;
  title: string;
  intro: string;
  format: StoryFormat;
  theme: string;
  authorNickname: string;
  readMinutes: number;
  image?: ImageAsset;
  body: string[];
  lessons: string[];
};

export type Confession = {
  id: string;
  text: string;
  postedAs: "anonymous" | "nickname";
  nickname?: string;
  mood: string;
  hugs: number;
  postedAgo: string;
};

export type CommunityThread = {
  id: string;
  title: string;
  preview: string;
  space: string;
  replies: number;
  tone: Tone;
  lastActive: string;
};

export type ProfessionalCategory = "Therapist" | "Counselor" | "Psychologist" | "Life coach" | "Wellness practitioner";

export type Professional = {
  id: string;
  name: string;
  role: ProfessionalCategory;
  focusAreas: string[];
  location: string;
  sessionModes: ("Online" | "In person")[];
  languages: string[];
  bio: string;
  image: ImageAsset;
  /** Every profile in the prototype is demo content. Never present as verified. */
  isDemo: true;
};

export type EventCategory =
  | "Mental-wellness talk"
  | "Workshop"
  | "Mindfulness session"
  | "Psychology discussion"
  | "Self-development"
  | "Financial literacy"
  | "Relationships & family"
  | "Youth"
  | "Networking"
  | "Retreat"
  | "Conference"
  | "Charity & awareness";

export type MazEvent = {
  id: string;
  title: string;
  category: EventCategory;
  host: "maz" | "external";
  organizer: string;
  speaker?: string;
  date: string; // ISO date
  startTime: string; // "18:00"
  endTime: string;
  format: "Online" | "In person";
  location: string;
  cost: { free: true } | { free: false; price: Price };
  summary: string;
  description: string[];
  agenda?: string[];
  image: ImageAsset;
};

export type ReflectionPrompt = {
  id: string;
  kind: "Daily reflection" | "Mindfulness";
  prompt: string;
  hint?: string;
};

export type ReflectionEntry = {
  id: string;
  date: string;
  prompt: string;
  text: string;
  mood: string;
};

export type GrowTrack = {
  id: string;
  title: string;
  area: "Financial literacy" | "Life skills" | "Personal development" | "Career growth" | "Communication" | "Self-awareness" | "Relationships";
  summary: string;
  steps: string[];
  minutes: number;
  tone: Tone;
};

/* ---------- Account ---------- */

export type MazUser = {
  id: string;
  nickname: string;
  fullName: string;
  email: string;
  interests: string[];
  joinedAt: string;
};

export type MazNotification = {
  id: string;
  title: string;
  body: string;
  ago: string;
  read: boolean;
};

export type Order = {
  id: string;
  placedAt: string;
  status: "Processing" | "Shipped" | "Delivered";
  items: { name: string; quantity: number }[];
  total: Price;
};
