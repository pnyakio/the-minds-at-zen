import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronLeft, Lightbulb } from "lucide-react";

import { SaveButton } from "@/components/common/SaveButton";
import { Badge } from "@/components/ui/badge";
import { StoryCard } from "@/components/zen/StoryCard";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/healing-out-loud/$slug")({
  loader: async ({ context: { queryClient }, params }) => {
    const story = await queryClient.ensureQueryData(q.story(params.slug));
    if (!story) throw notFound();
    await queryClient.ensureQueryData(q.stories());
    return { title: story.title, intro: story.intro };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Healing Out Loud | MAZ` : "Story unavailable — MAZ";
    const description = loaderData?.intro ?? "This story could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: StoryPage,
});

function StoryPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(q.story(slug));
  const { data: all } = useSuspenseQuery(q.stories());
  const s = data!;
  const more = all.filter((x) => x.id !== s.id).slice(0, 3);

  return (
    <article className="py-8 md:py-12">
      <div className="container-maz max-w-3xl">
        <Link to="/zen/healing-out-loud" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground"><ChevronLeft className="h-4 w-4" /> All stories</Link>
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap gap-2"><Badge variant="clay">{s.format}</Badge><Badge variant="outline">{s.theme}</Badge></div>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">{s.title}</h1>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Shared by <strong className="text-foreground">{s.authorNickname}</strong> · {s.readMinutes} min read</span>
            <SaveButton label={s.title} />
          </div>
        </div>
      </div>
      {s.image && (
        <div className="container-maz mt-8 max-w-5xl"><img src={s.image.src} alt={s.image.alt} className="aspect-[16/8] w-full rounded-4xl object-cover" /></div>
      )}
      <div className="container-maz mt-10 max-w-2xl space-y-6 text-lg leading-relaxed">
        <p className="font-display text-2xl italic leading-snug text-clay">{s.intro}</p>
        {s.body.map((p, i) => <p key={i}>{p}</p>)}
        <aside className="rounded-3xl bg-tint-honey p-6 text-tint-honey-foreground">
          <h2 className="flex items-center gap-2 font-display text-2xl"><Lightbulb className="h-5 w-5" /> What I'd want you to know</h2>
          <ul className="mt-4 space-y-2">
            {s.lessons.map((l) => <li key={l} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />{l}</li>)}
          </ul>
        </aside>
        <p className="text-sm text-muted-foreground">A personal experience shared in the community, not professional advice. If you're struggling, consider <Link to="/zen/help" className="underline">finding support</Link>.</p>
      </div>
      <div className="container-maz mt-20">
        <h2 className="font-display text-3xl">More stories</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{more.map((m) => <StoryCard key={m.id} story={m} />)}</div>
      </div>
    </article>
  );
}
