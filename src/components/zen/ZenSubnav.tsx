import { Link } from "@tanstack/react-router";

import { zenNav } from "@/config/site";

/** Zen Space's own navigation: a calm, scrollable pill bar that stays under the main header. */
export function ZenSubnav() {
  return (
    <nav aria-label="Zen Space" className="sticky top-16 z-30 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-maz flex items-center gap-4">
        <span className="hidden shrink-0 font-display text-lg italic text-olive lg:block">Zen Space</span>
        <ul className="-mx-1 flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]">
          {zenNav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: "exact" in item && item.exact }}
                className="block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                activeProps={{ className: "!bg-olive !text-olive-foreground" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
