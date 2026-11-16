import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Price } from "@/types";

export function PriceTag({ price, className }: { price: Price; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5 font-semibold", className)}>
      {formatPrice(price).replace(" (TBC)", "")}
      {price.isPlaceholder && (
        <span className="rounded-full border border-dashed border-current/40 px-1.5 text-[0.6rem] font-bold uppercase tracking-wider opacity-70" title="Placeholder price — final pricing to be confirmed">
          Placeholder
        </span>
      )}
    </span>
  );
}
