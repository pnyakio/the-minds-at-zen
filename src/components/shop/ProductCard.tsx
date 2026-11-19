import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { toneSolid } from "@/lib/tone";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { PriceTag } from "./PriceTag";

export function ProductCard({ product }: { product: Product }) {
  const comingSoon = product.status === "coming-soon";
  return (
    <Link
      to="/shop/product/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col gap-3 rounded-3xl focus-visible:outline-offset-4"
    >
      <div className="relative overflow-hidden rounded-3xl bg-muted">
        <img
          src={product.images[0].src}
          alt={product.images[0].alt}
          loading="lazy"
          width={1024}
          height={1280}
          className={cn("aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]", comingSoon && "saturate-50")}
        />
        {product.images[1] && !comingSoon && (
          <img
            src={product.images[1].src}
            alt=""
            loading="lazy"
            className="absolute inset-0 aspect-[4/5] w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {comingSoon && <Badge variant="comingSoon" className="absolute left-3 top-3">Coming soon</Badge>}
        <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-background text-foreground opacity-0 shadow-soft transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="space-y-1 px-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight">{product.name}</h3>
          {product.colours.length > 0 && (
            <div className="mt-1.5 flex shrink-0 -space-x-1" aria-label={`${product.colours.length} colours`}>
              {product.colours.map((c) => (
                <span key={c.name} className={cn("h-3.5 w-3.5 rounded-full ring-2 ring-background", toneSolid[c.swatch])} title={c.name} />
              ))}
            </div>
          )}
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.shortDescription}</p>
        <div className="flex flex-col items-start gap-1.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          {comingSoon ? <span className="text-sm font-semibold text-muted-foreground">Not yet available</span> : <PriceTag price={product.price} className="text-sm" />}
          <span className="text-sm font-semibold underline decoration-honey decoration-2 underline-offset-4">View details</span>
        </div>
      </div>
    </Link>
  );
}
