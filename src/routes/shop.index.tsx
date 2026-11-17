import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Leaf, Package, Sparkles } from "lucide-react";

import { images } from "@/assets/images";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CategoryTile } from "@/components/shop/CategoryTile";
import { ProductCard } from "@/components/shop/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { q } from "@/services/queries";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "MAZ Shop — Hoodies, sweatshirts, tees & totes" },
      { name: "description", content: "Shop Minds at Zen hoodies, sweatshirts, t-shirts and tote bags in our olive, honey and linen palette. Affirmation cards coming soon." },
      { property: "og:title", content: "MAZ Shop" },
      { property: "og:description", content: "Meaningful everyday pieces from Minds at Zen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) =>
    Promise.all([queryClient.ensureQueryData(q.categories()), queryClient.ensureQueryData(q.products())]),
  component: ShopHome,
});

function ShopHome() {
  const { data: categories } = useSuspenseQuery(q.categories());
  const { data: products } = useSuspenseQuery(q.products());
  const featured = products.filter((p) => p.featured);
  const deck = categories.find((c) => c.comingSoon);

  return (
    <div className="container-maz space-y-20 py-8 md:py-12">
      {/* Hero */}
      <section className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-4xl p-8 text-espresso-foreground md:p-12">
          <img src={images.hoodieLifestyle.src} alt={images.hoodieLifestyle.alt} className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-tr from-espresso/90 via-espresso/40 to-transparent" />
          <Badge variant="solid" className="w-fit">New season</Badge>
          <h1 className="mt-4 max-w-xl font-display text-5xl leading-[0.95] md:text-7xl">Wear what you're working on.</h1>
          <p className="mt-4 max-w-md opacity-90">Soft, sturdy pieces in our earth-and-honey palette — each with a small sun to remind you to pause.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="honey" size="lg"><Link to="/shop/category/$slug" params={{ slug: "hoodies" }}>Shop hoodies <ArrowRight /></Link></Button>
            <Button asChild variant="soft" size="lg"><a href="#all">See everything</a></Button>
          </div>
        </div>
        <div className="grid gap-5">
          <div className="flex flex-col justify-between rounded-4xl bg-tint-olive p-8 text-tint-olive-foreground">
            <Leaf className="h-7 w-7" aria-hidden />
            <div>
              <h2 className="font-display text-3xl">Made to be lived in</h2>
              <p className="mt-2 text-sm opacity-85">Heavyweight cotton and fleece, designed for slow mornings and long talks.</p>
            </div>
          </div>
          {deck && (
            <Link to="/shop/category/$slug" params={{ slug: deck.slug }} className="group relative flex items-end overflow-hidden rounded-4xl bg-tint-lemon p-8 text-tint-lemon-foreground">
              <img src={deck.image.src} alt="" className="absolute right-0 top-0 h-full w-1/2 object-cover saturate-50 transition-transform duration-700 group-hover:scale-105" />
              <div className="relative max-w-[55%]">
                <Badge variant="comingSoon">Coming soon</Badge>
                <h2 className="mt-3 font-display text-3xl">Affirmation cards</h2>
                <p className="mt-1 text-sm opacity-85">Still being written with our community.</p>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Categories */}
      <section>
        <SectionHeading eyebrow="Shop by category" title="Find your piece" />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {categories.map((c) => (
            <CategoryTile key={c.slug} category={c} />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section id="all" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Featured"
          title="Our favourites right now"
          action={<Button asChild variant="link"><Link to="/shop/category/$slug" params={{ slug: "all" }}>View all products</Link></Button>}
        />
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="grid gap-4 rounded-4xl bg-card p-8 shadow-soft sm:grid-cols-3 md:p-10">
        {[
          { icon: Sparkles, title: "Designed with meaning", text: "Every piece connects back to the MAZ philosophy." },
          { icon: Package, title: "Checkout coming soon", text: "This shop is a preview — no payments are taken yet." },
          { icon: Leaf, title: "Prices to be confirmed", text: "Prices shown are placeholders until launch." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tint-honey text-tint-honey-foreground"><Icon className="h-5 w-5" /></div>
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
