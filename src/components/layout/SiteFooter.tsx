import { Link } from "@tanstack/react-router";

import { LogoMark } from "@/components/brand/Logo";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "Zen Space",
    links: [
      { to: "/zen/learn", label: "Learn" },
      { to: "/zen/healing-out-loud", label: "Healing Out Loud" },
      { to: "/zen/events", label: "Events" },
      { to: "/zen/help", label: "Find Help" },
    ],
  },
  {
    title: "MAZ Shop",
    links: [
      { to: "/shop", label: "Shop home" },
      { to: "/shop/category/$slug", slug: "hoodies", label: "Hoodies" },
      { to: "/shop/category/$slug", slug: "t-shirts", label: "T-shirts" },
      { to: "/shop/category/$slug", slug: "tote-bags", label: "Tote bags" },
    ],
  },
  {
    title: "MAZ",
    links: [
      { to: "/about", label: "About MAZ" },
      { to: "/my-maz", label: "My MAZ" },
      { to: "/settings", label: "Settings" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-espresso text-espresso-foreground">
      <div className="container-maz grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <LogoMark />
            <span className="font-display text-2xl">Minds at Zen</span>
          </div>
          <p className="font-display text-3xl italic leading-tight text-lemon">
            {siteConfig.philosophy.join(". ")}.
          </p>
          <p className="max-w-sm text-sm opacity-70">
            MAZ is not a crisis or emergency service. If you are in danger, please contact local emergency services right away.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="eyebrow mb-4 text-honey">{col.title}</h2>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  {"slug" in l ? (
                    <Link to="/shop/category/$slug" params={{ slug: l.slug }} className="text-sm opacity-80 transition-opacity hover:opacity-100 hover:underline">
                      {l.label}
                    </Link>
                  ) : (
                    <Link to={l.to} className="text-sm opacity-80 transition-opacity hover:opacity-100 hover:underline">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-espresso-foreground/10">
        <div className="container-maz flex flex-col gap-2 py-6 text-xs opacity-60 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Minds at Zen. Prototype — content is for demonstration.</span>
          <span>Made with care in Nairobi.</span>
        </div>
      </div>
    </footer>
  );
}
