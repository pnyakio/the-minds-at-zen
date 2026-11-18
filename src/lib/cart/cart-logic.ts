import type { CartItem, Price, Product } from "@/types";

/** Pure cart rules, kept free of React so they're easy to test and reuse on the server later. */

export class ProductUnavailableError extends Error {
  constructor(name: string) {
    super(`${name} is not available for purchase yet.`);
  }
}

export function lineKey(item: Pick<CartItem, "productId" | "size" | "colour">) {
  return [item.productId, item.size ?? "", item.colour ?? ""].join("|");
}

export function addToCart(
  items: CartItem[],
  product: Product,
  opts: { size?: string | undefined; colour?: string | undefined; quantity?: number } = {},
): CartItem[] {
  if (product.status !== "available") throw new ProductUnavailableError(product.name);
  const quantity = Math.max(1, opts.quantity ?? 1);
  const incoming: CartItem = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0],
    price: product.price,
    size: opts.size,
    colour: opts.colour,
    quantity,
  };
  const key = lineKey(incoming);
  const existing = items.find((i) => lineKey(i) === key);
  if (existing) {
    return items.map((i) => (lineKey(i) === key ? { ...i, quantity: i.quantity + quantity } : i));
  }
  return [...items, incoming];
}

export function setQuantity(items: CartItem[], key: string, quantity: number): CartItem[] {
  if (quantity <= 0) return items.filter((i) => lineKey(i) !== key);
  return items.map((i) => (lineKey(i) === key ? { ...i, quantity } : i));
}

export function cartCount(items: CartItem[]) {
  return items.reduce((n, i) => n + i.quantity, 0);
}

export function cartSubtotal(items: CartItem[], currency: string): Price {
  return {
    amount: items.reduce((sum, i) => sum + i.price.amount * i.quantity, 0),
    currency,
    isPlaceholder: items.some((i) => i.price.isPlaceholder),
  };
}
