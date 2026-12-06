/** Central app configuration. Values here are easy to change without touching components. */
export const siteConfig = {
  name: "Minds at Zen",
  shortName: "MAZ",
  philosophy: ["Discover", "Reflect", "Connect", "Grow"] as const,
  tagline: "A space to learn. A space to reflect. A space to grow.",
  /** Currency is a placeholder decision until pricing is confirmed. */
  currency: "KES",
  locale: "en-KE",
  /**
   * Base URL for opted-in NestJS service reads.
   * Defaults to the deployed backend; `VITE_API_URL` (e.g. `.env.local` pointing at
   * `http://localhost:3000/v1`, or an empty value for mock data) overrides it.
   */
  apiBaseUrl:
    (import.meta.env["VITE_API_URL"] as string | undefined) ?? "https://maz-api-v38d.onrender.com/v1",
};

export const mainNav = [
  { to: "/zen", label: "Zen Space" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About MAZ" },
] as const;

export const zenNav = [
  { to: "/zen", label: "Overview", exact: true },
  { to: "/zen/learn", label: "Learn" },
  { to: "/zen/healing-out-loud", label: "Healing Out Loud" },
  { to: "/zen/confessions", label: "Confessions" },
  { to: "/zen/connect", label: "Connect" },
  { to: "/zen/events", label: "Events" },
  { to: "/zen/help", label: "Find Help" },
  { to: "/zen/reflect", label: "Reflect" },
  { to: "/zen/grow", label: "Grow" },
] as const;
