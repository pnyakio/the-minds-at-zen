import { createFileRoute, Link } from "@tanstack/react-router";

import { images } from "@/assets/images";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About MAZ — Minds at Zen" },
      { name: "description", content: "Why Minds at Zen exists: a welcoming ecosystem for mental wellness, personal growth and meaningful everyday products." },
      { property: "og:title", content: "About Minds at Zen" },
      { property: "og:description", content: "One ecosystem, two experiences: Zen Space and MAZ Shop." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { title: "Human first", text: "Warm, honest and judgement-free. Real stories over polished perfection.", tone: "bg-tint-clay text-tint-clay-foreground" },
  { title: "Gentle by design", text: "We show the path, not everything on the path — so nobody feels overwhelmed.", tone: "bg-tint-olive text-tint-olive-foreground" },
  { title: "Practical growth", text: "Wellbeing includes money, work, relationships and everyday life skills.", tone: "bg-tint-honey text-tint-honey-foreground" },
  { title: "Safe & private", text: "Reflections are private by default. Anonymity is a choice, not an afterthought.", tone: "bg-tint-lagoon text-tint-lagoon-foreground" },
];

function AboutPage() {
  return (
    <div className="container-maz space-y-24 py-12 md:py-16">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6 animate-rise">
          <p className="eyebrow text-honey">About MAZ</p>
          <h1 className="font-display text-5xl leading-[0.95] md:text-7xl">Wellness that feels like <em className="text-olive">home</em>, not a hospital.</h1>
          <p className="text-lg text-muted-foreground">
            Minds at Zen began with a simple idea: the conversations that help us most are often the ones nobody has with us early enough. MAZ is where those conversations live — alongside tools to reflect, people to connect with and pieces that remind you to pause.
          </p>
        </div>
        <div className="relative">
          <img src={images.journaling.src} alt={images.journaling.alt} className="aspect-[4/3] w-full rounded-4xl object-cover shadow-lift" />
          <div className="absolute -bottom-6 -left-4 rounded-3xl bg-lemon px-6 py-4 font-display text-xl text-lemon-foreground shadow-soft md:-left-8">
            {siteConfig.philosophy.join(" · ")}
          </div>
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="What we believe" title="Four things that guide every decision" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className={`rounded-3xl p-6 ${v.tone}`}>
              <h3 className="font-display text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm opacity-85">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-4xl bg-card p-8 shadow-soft md:p-10">
          <p className="eyebrow text-olive">Experience one</p>
          <h2 className="mt-2 font-display text-4xl">Zen Space</h2>
          <p className="mt-3 text-muted-foreground">Learn, Healing Out Loud, Confessions, Connect, Events, Find Help, Reflect and Grow.</p>
          <Button asChild variant="olive" className="mt-6"><Link to="/zen">Explore Zen Space</Link></Button>
        </div>
        <div className="rounded-4xl bg-card p-8 shadow-soft md:p-10">
          <p className="eyebrow text-honey">Experience two</p>
          <h2 className="mt-2 font-display text-4xl">MAZ Shop</h2>
          <p className="mt-3 text-muted-foreground">Hoodies, sweatshirts, t-shirts and tote bags — with affirmation cards on the way.</p>
          <Button asChild variant="honey" className="mt-6"><Link to="/shop">Visit MAZ Shop</Link></Button>
        </div>
      </section>
    </div>
  );
}
