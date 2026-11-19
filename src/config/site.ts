/** Central app configuration. Values here are easy to change without touching components. */
export const siteConfig = {
  name: "Minds at Zen",
  shortName: "MAZ",
  philosophy: ["Discover", "Reflect", "Connect", "Grow"] as const,
  tagline: "A space to learn. A space to reflect. A space to grow.",
  /** Currency is a placeholder decision until pricing is confirmed. */
  currency: "KES",
  locale: "en-KE",
  /** Base URL for the future NestJS REST API. Set VITE_API_URL to enable real requests. */
  apiBaseUrl: (import.meta.env["VITE_API_URL"] as string | undefined) ?? "",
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
