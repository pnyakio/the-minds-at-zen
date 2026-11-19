import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, CalendarHeart, HeartHandshake, Sprout } from "lucide-react";

import { images } from "@/assets/images";
import { HeroScene } from "@/components/brand/HeroScene";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/zen/EventCard";
import { StoryCard } from "@/components/zen/StoryCard";
import { siteConfig } from "@/config/site";
import { q } from "@/services/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Minds at Zen — A space to learn, reflect and grow" },
      { name: "description", content: "MAZ is one ecosystem with two destinations: Zen Space for wellness, learning and community, and MAZ Shop for meaningful everyday pieces." },
      { property: "og:title", content: "Minds at Zen — A space to learn, reflect and grow" },
      { property: "og:description", content: "Discover. Reflect. Connect. Grow. Explore Zen Space and MAZ Shop." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(q.products()),
      queryClient.ensureQueryData(q.stories()),
      queryClient.ensureQueryData(q.events()),
    ]),
  component: HomePage,
});

const pillars = [
  { word: "Discover", text: "Ideas, guides and tools for everyday wellbeing.", icon: BookOpen, tone: "bg-tint-honey text-tint-honey-foreground" },
  { word: "Reflect", text: "Private prompts and journaling, at your own pace.", icon: Sprout, tone: "bg-tint-olive text-tint-olive-foreground" },
  { word: "Connect", text: "Stories, community and events with real people.", icon: HeartHandshake, tone: "bg-tint-clay text-tint-clay-foreground" },
  { word: "Grow", text: "Practical life skills — money, work, relationships.", icon: CalendarHeart, tone: "bg-tint-lagoon text-tint-lagoon-foreground" },
];

function HomePage() {
  const { data: products } = useSuspenseQuery(q.products());
  const { data: stories } = useSuspenseQuery(q.stories());
  const { data: events } = useSuspenseQuery(q.events());
  const featuredProduct = products.find((p) => p.featured);
  const nextEvent = events.find((e) => e.host === "maz");
  const story = stories[0];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-gradient-hero" />
        <div className="container-maz relative grid items-center gap-10 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
          <div className="space-y-8 animate-rise">
            <p className="eyebrow text-olive">Minds at Zen</p>
            <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-medium leading-[0.95]">
              <span className="block lg:whitespace-nowrap">A space to <em className="text-honey">learn.</em></span>
              <span className="block lg:whitespace-nowrap">A space to <em className="text-olive">reflect.</em></span>
              <span className="block lg:whitespace-nowrap">A space to <em className="text-clay">grow.</em></span>
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground">
              MAZ is one warm, connected world with two doors — <strong className="text-foreground">Zen Space</strong> for wellness, learning and community, and <strong className="text-foreground">MAZ Shop</strong> for pieces that carry the same calm.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="xl" variant="olive">
                <Link to="/zen">Explore Zen Space <ArrowRight /></Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link to="/shop">Visit MAZ Shop</Link>
              </Button>
            </div>
          </div>
          <HeroScene />
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="container-maz py-16 md:py-24">
        <SectionHeading
          eyebrow="Our philosophy"
          title={<>{siteConfig.philosophy.join(". ")}.</>}
          description="Show the path, not everything on the path. Start wherever feels right — you can always go further."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ word, text, icon: Icon, tone }, i) => (
            <li key={word} className={`card-lift rounded-3xl p-6 ${tone} animate-rise`} style={{ animationDelay: `${i * 80}ms` }}>
              <Icon className="h-7 w-7" aria-hidden />
              <h3 className="mt-10 font-display text-3xl">{word}</h3>
              <p className="mt-2 text-sm opacity-85">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* TWO DESTINATIONS */}
      <section className="container-maz">
        <div className="grid gap-5 lg:grid-cols-2">
          <Link to="/zen" className="group relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden rounded-4xl p-8 text-espresso-foreground md:p-10">
            <img src={images.communityCircle.src} alt={images.communityCircle.alt} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/50 to-transparent" />
            <p className="eyebrow text-lemon">Destination one</p>
            <h2 className="mt-2 font-display text-5xl md:text-6xl">Zen Space</h2>
            <p className="mt-3 max-w-md opacity-90">Learn, share stories, reflect privately, find events and discover support — all in one gentle place.</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">Step inside <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
          <Link to="/shop" className="group relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden rounded-4xl bg-tint-honey p-8 text-tint-honey-foreground md:p-10">
            <div className="absolute right-6 top-6 grid w-[52%] grid-cols-2 gap-3 md:right-10 md:top-10">
              <img src={images.teeHoney.src} alt="" loading="lazy" className="aspect-[4/5] rounded-2xl object-cover shadow-lift transition-transform duration-700 group-hover:-rotate-3" />
              <img src={images.toteCanvas.src} alt="" loading="lazy" className="mt-10 aspect-[4/5] rounded-2xl object-cover shadow-lift transition-transform duration-700 group-hover:rotate-3" />
            </div>
            <p className="eyebrow opacity-80">Destination two</p>
            <h2 className="mt-2 font-display text-5xl md:text-6xl">MAZ Shop</h2>
            <p className="mt-3 max-w-md opacity-90">Hoodies, sweatshirts, tees and totes in our earth-and-honey palette. Affirmation cards coming soon.</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">Browse the shop <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </section>

      {/* A PEEK — progressive disclosure: one of each */}
      <section className="container-maz py-20 md:py-28">
        <SectionHeading eyebrow="This week at MAZ" title="A little taste of what's inside" description="One story, one gathering, one piece. There's more when you're ready." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {story && <StoryCard story={story} />}
          {nextEvent && <EventCard event={nextEvent} />}
          {featuredProduct && (
            <div className="rounded-3xl bg-card p-4 shadow-soft">
              <ProductCard product={featuredProduct} />
            </div>
          )}
        </div>
      </section>

      {/* AFFIRMATION BAND */}
      <section className="container-maz">
        <div className="relative overflow-hidden rounded-4xl bg-gradient-grove px-8 py-16 text-center text-olive-foreground md:py-24">
          <div aria-hidden className="absolute -left-10 -top-10 h-48 w-48 animate-float-slow rounded-full bg-lemon/20" />
          <div aria-hidden className="absolute -bottom-16 right-10 h-64 w-64 animate-float rounded-full border-[24px] border-honey/30" />
          <p className="eyebrow relative opacity-80">A gentle reminder</p>
          <blockquote className="relative mx-auto mt-4 max-w-3xl font-display text-3xl italic leading-tight md:text-5xl">
            “You don't have to have it all figured out to take the next small step.”
          </blockquote>
          <Button asChild variant="soft" size="lg" className="relative mt-10">
            <Link to="/zen/reflect">Try today's reflection</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
