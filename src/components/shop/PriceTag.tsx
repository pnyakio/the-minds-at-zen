import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Price } from "@/types";

export function PriceTag({ price, className }: { price: Price; className?: string }) {
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-semibold [&>span:first-child]:whitespace-nowrap", className)}>
      <span>{formatPrice(price).replace(" (TBC)", "")}</span>
      {price.isPlaceholder && (
        <span className="rounded-full border border-dashed border-current/40 px-1.5 text-[0.6rem] font-bold uppercase tracking-wider opacity-70" title="Placeholder price — final pricing to be confirmed">
          Placeholder
        </span>
      )}
    </span>
  );
}
