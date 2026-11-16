import { Link } from "@tanstack/react-router";

import { Badge } from "@/components/ui/badge";
import { toneSurface } from "@/lib/tone";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types";

export function CategoryTile({ category, className }: { category: ProductCategory; className?: string }) {
  return (
    <Link
      to="/shop/category/$slug"
      params={{ slug: category.slug }}
      className={cn("group card-lift relative flex flex-col overflow-hidden rounded-3xl", toneSurface[category.tone], className)}
    >
      <div className="flex items-start justify-between gap-2 p-5">
        <div>
          <h3 className="font-display text-2xl">{category.name}</h3>
          <p className="mt-1 max-w-[22ch] text-sm opacity-80">{category.tagline}</p>
        </div>
        {category.comingSoon && <Badge variant="comingSoon">Soon</Badge>}
      </div>
      <div className="mt-auto overflow-hidden">
        <img
          src={category.image.src}
          alt={category.image.alt}
          loading="lazy"
          className={cn("aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105", category.comingSoon && "saturate-50")}
        />
      </div>
    </Link>
  );
}
