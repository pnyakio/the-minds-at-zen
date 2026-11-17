import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

import { DemoNotice } from "@/components/common/DemoNotice";
import { PriceTag } from "@/components/shop/PriceTag";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/lib/cart/cart-provider";

export const Route = createFileRoute("/shop/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout (preview) — MAZ Shop" },
      { name: "description", content: "Preview of the MAZ Shop checkout. No payments are processed." },
      { property: "og:title", content: "Checkout preview — MAZ Shop" },
      { property: "og:description", content: "Preview of the MAZ Shop checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="container-maz grid min-h-[60vh] place-items-center py-16">
        <div className="max-w-md space-y-5 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-olive" />
          <h1 className="font-display text-4xl">That's how checkout will feel.</h1>
          <p className="text-muted-foreground">This was a preview — no order was placed and no payment was taken. Thank you for trying it.</p>
          <Button asChild variant="honey"><Link to="/shop">Back to the shop</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-maz py-10 md:py-14">
      <h1 className="font-display text-5xl">Checkout</h1>
      <DemoNotice className="mt-4 max-w-2xl">Checkout preview only. Nothing you type here is sent or saved, and no payment is processed.</DemoNotice>

      <form
        className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]"
        onSubmit={(e) => {
          e.preventDefault();
          clear();
          setDone(true);
        }}
      >
        <div className="space-y-8">
          <fieldset className="space-y-4 rounded-3xl bg-card p-6 shadow-soft">
            <legend className="float-left mb-2 font-display text-2xl">Contact & delivery</legend>
            <div className="clear-both grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name" autoComplete="name" />
              <Field id="phone" label="Phone number" type="tel" autoComplete="tel" />
              <Field id="email" label="Email" type="email" autoComplete="email" className="sm:col-span-2" />
              <Field id="address" label="Delivery address" autoComplete="street-address" className="sm:col-span-2" />
              <Field id="city" label="Town / City" autoComplete="address-level2" />
            </div>
          </fieldset>
          <fieldset className="space-y-4 rounded-3xl bg-card p-6 shadow-soft">
            <legend className="float-left mb-2 font-display text-2xl">Payment method</legend>
            <RadioGroup defaultValue="mpesa" className="clear-both grid gap-3 sm:grid-cols-2">
              {[
                { v: "mpesa", l: "M-Pesa", d: "Coming soon" },
                { v: "card", l: "Card", d: "Coming soon" },
              ].map((o) => (
                <Label key={o.v} htmlFor={o.v} className="flex cursor-pointer items-center gap-3 rounded-2xl border p-4 has-[:checked]:border-honey has-[:checked]:bg-tint-honey">
                  <RadioGroupItem id={o.v} value={o.v} />
                  <span><span className="block font-semibold">{o.l}</span><span className="text-xs text-muted-foreground">{o.d}</span></span>
                </Label>
              ))}
            </RadioGroup>
          </fieldset>
        </div>
        <aside className="h-fit space-y-4 rounded-3xl bg-tint-olive p-6 text-tint-olive-foreground lg:sticky lg:top-24">
          <h2 className="font-display text-2xl">Order summary</h2>
          {items.length === 0 ? (
            <p className="text-sm opacity-80">Your bag is empty. <Link to="/shop" className="underline">Add something first.</Link></p>
          ) : (
            <ul className="space-y-2 text-sm">
              {items.map((i) => (
                <li key={`${i.productId}${i.size}${i.colour}`} className="flex justify-between gap-2"><span>{i.quantity} × {i.name}</span></li>
              ))}
            </ul>
          )}
          <div className="flex justify-between border-t border-current/20 pt-3 font-semibold"><span>Total</span><PriceTag price={subtotal} /></div>
          <Button type="submit" size="lg" className="w-full" disabled={items.length === 0}>Place preview order</Button>
        </aside>
      </form>
    </div>
  );
}

function Field({ id, label, className, ...props }: { id: string; label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-1.5 block">{label}</Label>
      <Input id={id} className="h-11 rounded-xl" {...props} />
    </div>
  );
}
