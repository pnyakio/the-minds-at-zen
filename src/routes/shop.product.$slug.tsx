import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronLeft, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { TiltImage } from "@/components/brand/TiltImage";
import { DemoNotice } from "@/components/common/DemoNotice";
import { useSignInPrompt } from "@/components/common/use-sign-in-prompt";
import { PriceTag } from "@/components/shop/PriceTag";
import { ProductCard } from "@/components/shop/ProductCard";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart/cart-provider";
import { toneSolid } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/shop/product/$slug")({
  loader: async ({ context: { queryClient }, params }) => {
    const product = await queryClient.ensureQueryData(q.product(params.slug));
    if (!product) throw notFound();
    await queryClient.ensureQueryData(q.products(product.category));
    return { name: product.name, description: product.shortDescription };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — MAZ Shop` : "Product unavailable — MAZ Shop";
    const description = loaderData?.description ?? "This product could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(q.product(slug));
  const { data: siblings } = useSuspenseQuery(q.products(product!.category));
  const p = product!;
  const { add } = useCart();
  const promptSignIn = useSignInPrompt();
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string | undefined>(p.sizes.length === 1 ? p.sizes[0] : undefined);
  const [colour, setColour] = useState<string | undefined>(p.colours[0]?.name);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const comingSoon = p.status === "coming-soon";

  const handleAdd = () => {
    if (p.sizes.length > 0 && !size) {
      setSizeError(true);
      return;
    }
    add(p, { size, colour, quantity: qty });
  };

  return (
    <div className="container-maz py-8 md:py-12">
      <Link to="/shop/category/$slug" params={{ slug: p.category }} className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-4 w-4" /> Back to {p.category.replace("-", " ")}
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 md:flex-row">
          <div className="flex gap-3 md:flex-col" role="tablist" aria-label="Product images">
            {p.images.map((img, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                aria-label={`Show image ${i + 1}`}
                onClick={() => setActive(i)}
                className={cn("overflow-hidden rounded-2xl ring-2 ring-transparent transition", active === i ? "ring-honey" : "opacity-70 hover:opacity-100")}
              >
                <img src={img.src} alt="" className="h-24 w-20 object-cover" />
              </button>
            ))}
          </div>
          <TiltImage image={p.images[active] ?? p.images[0]} className={cn("flex-1", comingSoon && "saturate-50")} priority />
        </div>

        {/* Details */}
        <div className="space-y-7">
          <div className="space-y-3">
            {comingSoon ? <Badge variant="comingSoon">Coming soon</Badge> : <Badge variant="olive">{p.category.replace("-", " ")}</Badge>}
            <h1 className="font-display text-4xl leading-tight md:text-5xl">{p.name}</h1>
            {!comingSoon && <PriceTag price={p.price} className="text-xl" />}
            <p className="text-lg text-muted-foreground">{p.description}</p>
          </div>

          {comingSoon ? (
            <div className="space-y-4">
              <DemoNotice>This product hasn't been released yet and can't be purchased.</DemoNotice>
              <Button size="lg" variant="soft" onClick={() => promptSignIn("get notified when it launches")}>Notify me when it's ready</Button>
            </div>
          ) : (
            <>
              {p.colours.length > 0 && (
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold">Colour: <span className="font-normal text-muted-foreground">{colour}</span></legend>
                  <div className="flex gap-3">
                    {p.colours.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setColour(c.name)}
                        aria-pressed={colour === c.name}
                        aria-label={c.name}
                        className={cn("h-10 w-10 rounded-full ring-offset-2 ring-offset-background transition", toneSolid[c.swatch], colour === c.name ? "ring-2 ring-foreground" : "ring-1 ring-border")}
                      />
                    ))}
                  </div>
                </fieldset>
              )}

              {p.sizes.length > 1 && (
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold">Size</legend>
                  <div className="flex flex-wrap gap-2">
                    {p.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => { setSize(s); setSizeError(false); }}
                        aria-pressed={size === s}
                        className={cn("h-11 min-w-12 rounded-full border px-4 text-sm font-semibold transition", size === s ? "border-primary bg-primary text-primary-foreground" : "hover:border-foreground/50")}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {sizeError && <p className="mt-2 text-sm text-destructive" role="alert">Please choose a size first.</p>}
                </fieldset>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-12 items-center gap-1 rounded-full border px-1.5">
                  <button className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted" onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
                  <span className="w-6 text-center font-semibold" aria-live="polite">{qty}</span>
                  <button className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted" onClick={() => setQty((n) => n + 1)} aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
                </div>
                <Button size="lg" variant="honey" className="flex-1" onClick={handleAdd}>Add to bag</Button>
              </div>
            </>
          )}

          <Accordion type="single" collapsible defaultValue="details" className="border-t">
            <AccordionItem value="details">
              <AccordionTrigger className="font-semibold">Details</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                  {p.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="care">
              <AccordionTrigger className="font-semibold">Care & delivery</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">Care instructions and delivery options will be confirmed before launch.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {siblings.length > 1 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl">You might also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {siblings.filter((s) => s.id !== p.id).slice(0, 4).map((s) => <ProductCard key={s.id} product={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}
