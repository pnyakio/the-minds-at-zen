import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { siteConfig } from "@/config/site";
import type { CartItem, Price, Product } from "@/types";
import { addToCart, cartCount, cartSubtotal, lineKey, ProductUnavailableError, setQuantity } from "./cart-logic";

const STORAGE_KEY = "maz-cart";

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: Price;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product, opts?: { size?: string | undefined; colour?: string | undefined; quantity?: number }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Prototype cart kept in this browser only. When the NestJS API exists, swap the
 * localStorage reads/writes for calls to services/api/cart.ts.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const add = useCallback<CartContextValue["add"]>((product, opts) => {
    try {
      setItems((prev) => addToCart(prev, product, opts));
      toast.success(`${product.name} added to your bag`);
      setOpen(true);
    } catch (e) {
      if (e instanceof ProductUnavailableError) toast(e.message);
      else throw e;
    }
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: cartCount(items),
      subtotal: cartSubtotal(items, siteConfig.currency),
      isOpen,
      setOpen,
      add,
      updateQuantity: (key, q) => setItems((prev) => setQuantity(prev, key, q)),
      clear: () => setItems([]),
    }),
    [items, isOpen, add],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export { lineKey };
