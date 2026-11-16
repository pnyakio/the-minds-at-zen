import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { lineKey, useCart } from "@/lib/cart/cart-provider";
import { formatPrice } from "@/lib/format";

export function CartSheet() {
  const { items, isOpen, setOpen, subtotal, updateQuantity } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col bg-background sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">Your bag</SheetTitle>
          <SheetDescription>Prototype bag — saved in this browser only.</SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-tint-honey text-tint-honey-foreground">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <p className="text-muted-foreground">Your bag is empty — for now.</p>
            <Button asChild variant="honey" onClick={() => setOpen(false)}>
              <Link to="/shop">Visit MAZ Shop</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="-mx-2 flex-1 space-y-3 overflow-y-auto px-2 py-2">
              {items.map((item) => {
                const key = lineKey(item);
                return (
                  <li key={key} className="flex gap-3 rounded-2xl bg-card p-3 shadow-soft">
                    <img src={item.image.src} alt={item.image.alt} className="h-20 w-16 rounded-xl object-cover" />
                    <div className="flex flex-1 flex-col">
                      <span className="font-semibold leading-tight">{item.name}</span>
                      <span className="text-xs text-muted-foreground">{[item.colour, item.size].filter(Boolean).join(" · ")}</span>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full border px-1">
                          <button className="grid h-7 w-7 place-items-center rounded-full hover:bg-muted" onClick={() => updateQuantity(key, item.quantity - 1)} aria-label={`Remove one ${item.name}`}>
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-sm font-semibold">{item.quantity}</span>
                          <button className="grid h-7 w-7 place-items-center rounded-full hover:bg-muted" onClick={() => updateQuantity(key, item.quantity + 1)} aria-label={`Add one ${item.name}`}>
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold">{formatPrice({ ...item.price, amount: item.price.amount * item.quantity })}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-3 border-t pt-4">
              <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {subtotal.isPlaceholder && <p className="text-xs text-muted-foreground">Prices are placeholders until final pricing is confirmed.</p>}
              <div className="flex gap-2">
                <Button asChild variant="outline" className="flex-1" onClick={() => setOpen(false)}>
                  <Link to="/shop/cart">View bag</Link>
                </Button>
                <Button asChild className="flex-1" onClick={() => setOpen(false)}>
                  <Link to="/shop/checkout">Checkout</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
