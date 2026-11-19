import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Bell, Bookmark, CalendarDays, NotebookPen, Package, Sparkles } from "lucide-react";

import { DemoNotice } from "@/components/common/DemoNotice";
import { PriceTag } from "@/components/shop/PriceTag";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { q } from "@/services/queries";

export const Route = createFileRoute("/my-maz")({
  head: () => ({
    meta: [
      { title: "My MAZ — Your space at Minds at Zen" },
      { name: "description", content: "Your saved articles and stories, private reflections, upcoming events, interests, notifications and shop orders." },
      { property: "og:title", content: "My MAZ" },
      { property: "og:description", content: "Everything you've saved and planned across MAZ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(q.me()),
      queryClient.ensureQueryData(q.saved()),
      queryClient.ensureQueryData(q.articles()),
      queryClient.ensureQueryData(q.stories()),
      queryClient.ensureQueryData(q.events()),
      queryClient.ensureQueryData(q.notifications()),
      queryClient.ensureQueryData(q.orders()),
      queryClient.ensureQueryData(q.myReflections()),
    ]),
  component: MyMazPage,
});

function MyMazPage() {
  const { data: me } = useSuspenseQuery(q.me());
  const { data: saved } = useSuspenseQuery(q.saved());
  const { data: articles } = useSuspenseQuery(q.articles());
  const { data: stories } = useSuspenseQuery(q.stories());
  const { data: events } = useSuspenseQuery(q.events());
  const { data: notes } = useSuspenseQuery(q.notifications());
  const { data: orders } = useSuspenseQuery(q.orders());
  const { data: reflections } = useSuspenseQuery(q.myReflections());

  const savedArticles = articles.filter((a) => saved.articles.includes(a.slug));
  const savedStories = stories.filter((s) => saved.stories.includes(s.slug));
  const upcoming = events.filter((e) => saved.events.includes(e.id));

  return (
    <div className="container-maz space-y-8 py-8 md:py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-honey">My MAZ</p>
          <h1 className="mt-2 font-display text-5xl">Hello, {me.nickname}.</h1>
          <p className="mt-2 text-muted-foreground">Here's your corner of Minds at Zen.</p>
        </div>
        <Button asChild variant="outline"><Link to="/profile">Edit profile</Link></Button>
      </div>
      <DemoNotice>You're viewing a sample account. Once sign-in launches, this page will show your own activity.</DemoNotice>

      <div className="grid gap-5 lg:grid-cols-3">
        <Panel icon={Bookmark} title="Saved reading" tone="bg-tint-olive text-tint-olive-foreground" className="lg:col-span-2">
          <ul className="grid gap-3 sm:grid-cols-2">
            {[...savedArticles.map((a) => ({ k: a.id, to: "/zen/learn/$slug" as const, slug: a.slug, title: a.title, img: a.image, tag: "Article" })),
              ...savedStories.map((s) => ({ k: s.id, to: "/zen/healing-out-loud/$slug" as const, slug: s.slug, title: s.title, img: s.image, tag: "Story" }))].map((i) => (
              <li key={i.k}>
                <Link to={i.to} params={{ slug: i.slug }} className="flex items-center gap-3 rounded-2xl bg-background/50 p-2 hover:bg-background/80">
                  {i.img && <img src={i.img.src} alt="" className="h-14 w-14 rounded-xl object-cover" />}
                  <span><span className="block text-xs opacity-70">{i.tag}</span><span className="text-sm font-semibold leading-tight">{i.title}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel icon={Bell} title="Notifications" tone="bg-card shadow-soft">
          <ul className="space-y-3">
            {notes.map((n) => (
              <li key={n.id} className="flex gap-3">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-muted-foreground/30" : "bg-honey"}`} />
                <span><span className="block text-sm font-semibold">{n.title}</span><span className="text-xs text-muted-foreground">{n.body} · {n.ago}</span></span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel icon={CalendarDays} title="Upcoming events" tone="bg-tint-honey text-tint-honey-foreground">
          <ul className="space-y-3">
            {upcoming.map((e) => (
              <li key={e.id}>
                <Link to="/zen/events/$id" params={{ id: e.id }} className="block rounded-2xl bg-background/50 p-3 hover:bg-background/80">
                  <span className="block text-xs opacity-75">{formatDate(e.date, { weekday: "short", day: "numeric", month: "short" })} · {e.startTime}</span>
                  <span className="text-sm font-semibold">{e.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel icon={NotebookPen} title="Private reflections" tone="bg-tint-clay text-tint-clay-foreground">
          <p className="font-display text-5xl">{reflections.length}</p>
          <p className="text-sm opacity-80">entries this month — visible only to you.</p>
          <Button asChild size="sm" className="mt-4"><Link to="/zen/reflect">Write today</Link></Button>
        </Panel>

        <Panel icon={Sparkles} title="Interests" tone="bg-tint-lagoon text-tint-lagoon-foreground">
          <div className="flex flex-wrap gap-2">{me.interests.map((i) => <Badge key={i} variant="outline" className="border-current/30">{i}</Badge>)}</div>
        </Panel>

        <Panel icon={Package} title="Shop orders" tone="bg-card shadow-soft" className="lg:col-span-3">
          <ul className="divide-y">
            {orders.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="font-semibold">{o.id}</span>
                <span className="text-sm text-muted-foreground">{o.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}</span>
                <span className="text-sm">{formatDate(o.placedAt)}</span>
                <Badge variant="olive">{o.status}</Badge>
                <PriceTag price={o.total} className="text-sm" />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function Panel({ icon: Icon, title, tone, className, children }: { icon: React.ComponentType<{ className?: string }>; title: string; tone: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={`rounded-3xl p-6 ${tone} ${className ?? ""}`}>
      <h2 className="mb-4 flex items-center gap-2 font-display text-2xl"><Icon className="h-5 w-5" />{title}</h2>
      {children}
    </section>
  );
}
