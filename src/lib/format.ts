import { siteConfig } from "@/config/site";
import type { Price } from "@/types";

/** Formats a price. Placeholder prices are always marked so they can't be mistaken for real ones. */
export function formatPrice(price: Price): string {
  const amount = new Intl.NumberFormat(siteConfig.locale, { maximumFractionDigits: 0 }).format(price.amount);
  return `${price.currency} ${amount}${price.isPlaceholder ? " (TBC)" : ""}`;
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-GB", opts).format(new Date(iso));
}
