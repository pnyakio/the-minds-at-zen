import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";

import { DemoNotice } from "@/components/common/DemoNotice";
import { PriceTag } from "@/components/shop/PriceTag";
import { Button } from "@/components/ui/button";
import { lineKey, useCart } from "@/lib/cart/cart-provider";

export const Route = createFileRoute("/shop/cart")({
  head: () => ({
    meta: [
      { title: "Your bag — MAZ Shop" },
      { name: "description", content: "Review the items in your MAZ Shop bag." },
      { property: "og:title", content: "Your bag — MAZ Shop" },
      { property: "og:description", content: "Review the items in your MAZ Shop bag." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, subtotal, updateQuantity } = useCart();

  return (
    <div className="container-maz py-10 md:py-14">
      <h1 className="font-display text-5xl">Your bag</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-4xl bg-card p-12 text-center shadow-soft">
          <p className="text-lg text-muted-foreground">Nothing here yet.</p>
          <Button asChild variant="honey" className="mt-6"><Link to="/shop">Browse MAZ Shop</Link></Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
          <ul className="space-y-4">
            {items.map((item) => {
              const key = lineKey(item);
              return (
                <li key={key} className="flex gap-4 rounded-3xl bg-card p-4 shadow-soft">
                  <img src={item.image.src} alt={item.image.alt} className="h-32 w-24 rounded-2xl object-cover" />
                  <div className="flex flex-1 flex-col">
                    <Link to="/shop/product/$slug" params={{ slug: item.slug }} className="font-display text-xl hover:underline">{item.name}</Link>
                    <span className="text-sm text-muted-foreground">{[item.colour, item.size].filter(Boolean).join(" · ")}</span>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1 rounded-full border px-1">
                        <button className="grid h-8 w-8 place-items-center rounded-full hover:bg-muted" onClick={() => updateQuantity(key, item.quantity - 1)} aria-label="Decrease quantity"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-6 text-center font-semibold">{item.quantity}</span>
                        <button className="grid h-8 w-8 place-items-center rounded-full hover:bg-muted" onClick={() => updateQuantity(key, item.quantity + 1)} aria-label="Increase quantity"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <PriceTag price={{ ...item.price, amount: item.price.amount * item.quantity }} />
                      <Button variant="ghost" size="icon" onClick={() => updateQuantity(key, 0)} aria-label={`Remove ${item.name}`}><Trash2 /></Button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <aside className="h-fit space-y-4 rounded-3xl bg-tint-honey p-6 text-tint-honey-foreground lg:sticky lg:top-24">
            <h2 className="font-display text-2xl">Summary</h2>
            <div className="flex justify-between"><span>Subtotal</span><PriceTag price={subtotal} /></div>
            <div className="flex justify-between text-sm opacity-80"><span>Delivery</span><span>Calculated at checkout</span></div>
            <Button asChild size="lg" className="w-full"><Link to="/shop/checkout">Continue to checkout</Link></Button>
            <DemoNotice className="bg-background/50">Prototype: prices are placeholders and no payment is taken.</DemoNotice>
          </aside>
        </div>
      )}
    </div>
  );
}
