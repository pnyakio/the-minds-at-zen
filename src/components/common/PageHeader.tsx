import type { ReactNode } from "react";

import { toneSurface } from "@/lib/tone";
import { cn } from "@/lib/utils";
import type { ImageAsset, Tone } from "@/types";

type Props = {
  eyebrow?: string | undefined;
  title: ReactNode;
  description?: ReactNode;
  tone?: Tone | undefined;
  image?: ImageAsset | undefined;
  children?: ReactNode;
};

/** Colourful banner used at the top of inner pages. */
export function PageHeader({ eyebrow, title, description, tone = "lemon", image, children }: Props) {
  return (
    <section className={cn("relative overflow-hidden rounded-4xl", toneSurface[tone])}>
      <div className={cn("grid items-center gap-8 p-8 md:p-12", image && "md:grid-cols-[1.2fr_1fr]")}>
        <div className="relative z-10 max-w-2xl space-y-4 animate-rise">
          {eyebrow && <p className="eyebrow opacity-80">{eyebrow}</p>}
          <h1 className="font-display text-4xl leading-[1.02] md:text-6xl">{title}</h1>
          {description && <p className="text-base opacity-85 md:text-lg">{description}</p>}
          {children}
        </div>
        {image && (
          <div className="relative hidden md:block">
            <img src={image.src} alt={image.alt} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
          </div>
        )}
      </div>
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-current opacity-[0.07]" />
    </section>
  );
}
