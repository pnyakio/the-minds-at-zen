import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, CalendarDays, Feather, HandHeart, MessageCircle, NotebookPen, Sprout, Stethoscope } from "lucide-react";

import { images } from "@/assets/images";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/zen/ArticleCard";
import { EventCard } from "@/components/zen/EventCard";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/")({
  head: () => ({
    meta: [
      { title: "Zen Space — Learn, reflect, connect and grow | MAZ" },
      { name: "description", content: "Zen Space by Minds at Zen: articles, Healing Out Loud stories, anonymous confessions, community, events, professional discovery and private reflection." },
      { property: "og:title", content: "Zen Space by Minds at Zen" },
      { property: "og:description", content: "A gentle place for mental wellness, learning and personal growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) =>
    Promise.all([queryClient.ensureQueryData(q.articles()), queryClient.ensureQueryData(q.events()), queryClient.ensureQueryData(q.prompts())]),
  component: ZenHome,
});

const areas = [
  { to: "/zen/learn", title: "Learn", text: "Articles and guides for everyday wellbeing.", icon: BookOpen, tone: "bg-tint-olive text-tint-olive-foreground" },
  { to: "/zen/healing-out-loud", title: "Healing Out Loud", text: "Lessons people wish they'd heard sooner.", icon: Feather, tone: "bg-tint-clay text-tint-clay-foreground" },
  { to: "/zen/confessions", title: "Confessions", text: "Say it anonymously. Be met with kindness.", icon: HandHeart, tone: "bg-tint-lemon text-tint-lemon-foreground" },
  { to: "/zen/connect", title: "Connect", text: "Conversations with people who get it.", icon: MessageCircle, tone: "bg-tint-lagoon text-tint-lagoon-foreground" },
  { to: "/zen/events", title: "Events", text: "Talks, workshops, retreats and more.", icon: CalendarDays, tone: "bg-tint-honey text-tint-honey-foreground" },
  { to: "/zen/help", title: "Find Help", text: "Discover therapists and counselors.", icon: Stethoscope, tone: "bg-tint-olive text-tint-olive-foreground" },
  { to: "/zen/reflect", title: "Reflect", text: "Private prompts and journaling.", icon: NotebookPen, tone: "bg-tint-clay text-tint-clay-foreground" },
  { to: "/zen/grow", title: "Grow", text: "Money, career, communication, life skills.", icon: Sprout, tone: "bg-tint-lagoon text-tint-lagoon-foreground" },
] as const;

function ZenHome() {
  const { data: articles } = useSuspenseQuery(q.articles());
  const { data: events } = useSuspenseQuery(q.events());
  const { data: prompts } = useSuspenseQuery(q.prompts());
  // Mock data always has prompts; the API contract guarantees at least one.
  const prompt = prompts[0]!;

  return (
    <div className="container-maz space-y-20 py-8 md:py-12">
      {/* Hero */}
      <section className="grid items-stretch gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-4xl p-8 text-espresso-foreground md:p-12">
          <img src={images.learnMindfulness.src} alt={images.learnMindfulness.alt} className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent" />
          <p className="eyebrow text-lemon">Welcome to Zen Space</p>
          <h1 className="mt-3 max-w-2xl font-display text-5xl leading-[0.95] md:text-7xl">Come as you are. Leave a little lighter.</h1>
          <p className="mt-4 max-w-lg opacity-90">Learn something, share something, or simply sit with your thoughts. No account needed to explore.</p>
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-4xl bg-tint-lemon p-8 text-tint-lemon-foreground">
          <div>
            <p className="eyebrow opacity-80">Today's reflection</p>
            <p className="mt-4 font-display text-3xl leading-snug">{prompt.prompt}</p>
            {prompt.hint && <p className="mt-3 text-sm opacity-75">{prompt.hint}</p>}
          </div>
          <Button asChild className="w-fit"><Link to="/zen/reflect">Start reflecting <ArrowRight /></Link></Button>
        </div>
      </section>

      {/* Areas */}
      <section>
        <SectionHeading eyebrow="Find your way" title="Eight gentle paths" description="Pick one. You can always come back for the others." />
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {areas.map(({ to, title, text, icon: Icon, tone }) => (
            <li key={to}>
              <Link to={to} className={`card-lift group flex h-full flex-col rounded-3xl p-5 md:p-6 ${tone}`}>
                <Icon className="h-6 w-6" aria-hidden />
                <h3 className="mt-8 font-display text-2xl">{title}</h3>
                <p className="mt-1 text-sm opacity-80">{text}</p>
                <ArrowRight className="mt-4 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionHeading eyebrow="Learn" title="Fresh reads" action={<Button asChild variant="link"><Link to="/zen/learn">All articles</Link></Button>} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {articles.slice(0, 3).map((a) => <ArticleCard key={a.id} article={a} />)}
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Events" title="Coming up" action={<Button asChild variant="link"><Link to="/zen/events">All events</Link></Button>} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {events.slice(0, 3).map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      </section>
    </div>
  );
}
