import { describe, expect, it } from "vitest";

import { addToCart, cartSubtotal, ProductUnavailableError } from "@/lib/cart/cart-logic";
import { formatPrice } from "@/lib/format";
import { products } from "@/mocks/shop";

const hoodie = products.find((p) => p.slug === "grove-hoodie")!;
const deck = products.find((p) => p.category === "affirmation-cards")!;

describe("MAZ Shop rules", () => {
  it("does not allow affirmation cards (coming soon) to be added to the bag", () => {
    expect(() => addToCart([], deck)).toThrow(ProductUnavailableError);
  });

  it("marks placeholder prices so they can't be mistaken for real ones", () => {
    expect(formatPrice({ amount: 4500, currency: "KES", isPlaceholder: true })).toContain("(TBC)");
    expect(formatPrice({ amount: 4500, currency: "KES", isPlaceholder: false })).not.toContain("TBC");
  });

  it("shows shop prices in Kenyan shillings", () => {
    expect(products.every((p) => p.price.currency === "KES")).toBe(true);
  });

  it("merges the same product, size and colour into one line and totals correctly", () => {
    let items = addToCart([], hoodie, { size: "M", colour: "Olive Grove" });
    items = addToCart(items, hoodie, { size: "M", colour: "Olive Grove", quantity: 2 });
    items = addToCart(items, hoodie, { size: "L", colour: "Olive Grove" });
    expect(items).toHaveLength(2);
    expect(items[0]!.quantity).toBe(3);
    const total = cartSubtotal(items, "KES");
    expect(total.amount).toBe(hoodie.price.amount * 4);
    expect(total.isPlaceholder).toBe(true);
  });
});
