import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/** MAZ wordmark: the embroidered "sun" ring from our products + the MAZ letters. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-9 w-9", className)}>
      <circle cx="20" cy="20" r="19" className="fill-honey" />
      <circle cx="20" cy="20" r="10.5" fill="none" strokeWidth="2.6" className="stroke-espresso dark:stroke-honey-foreground" />
      <circle cx="20" cy="20" r="3" className="fill-espresso dark:fill-honey-foreground" />
    </svg>
  );
}

export function Logo({ className, showTagline = true }: { className?: string; showTagline?: boolean }) {
  return (
    <Link to="/" className={cn("group flex items-center gap-2.5", className)} aria-label="Minds at Zen home">
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[30deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight">MAZ</span>
        {showTagline && <span className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Minds at Zen</span>}
      </span>
    </Link>
  );
}
