import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronLeft, Clock } from "lucide-react";

import { SaveButton } from "@/components/common/SaveButton";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/zen/ArticleCard";
import { formatDate } from "@/lib/format";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/learn/$slug")({
  loader: async ({ context: { queryClient }, params }) => {
    const article = await queryClient.ensureQueryData(q.article(params.slug));
    if (!article) throw notFound();
    await queryClient.ensureQueryData(q.articles());
    return { title: article.title, excerpt: article.excerpt };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Learn | MAZ` : "Article unavailable — MAZ";
    const description = loaderData?.excerpt ?? "This article could not be found.";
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
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(q.article(slug));
  const { data: all } = useSuspenseQuery(q.articles());
  const a = data!;
  const related = all.filter((x) => x.id !== a.id).slice(0, 3);

  return (
    <article className="py-8 md:py-12">
      <div className="container-maz max-w-4xl">
        <Link to="/zen/learn" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground"><ChevronLeft className="h-4 w-4" /> All articles</Link>
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2"><Badge variant="olive">{a.topic}</Badge><Badge variant="outline">{a.kind}</Badge></div>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">{a.title}</h1>
          <p className="text-xl text-muted-foreground">{a.excerpt}</p>
          <div className="flex items-center justify-between border-y py-3 text-sm text-muted-foreground">
            <span>{a.author} · {formatDate(a.publishedAt)} · <Clock className="inline h-3.5 w-3.5" /> {a.readMinutes} min</span>
            <SaveButton label={a.title} />
          </div>
        </div>
      </div>
      <div className="container-maz mt-8 max-w-5xl">
        <img src={a.image.src} alt={a.image.alt} className="aspect-[16/8] w-full rounded-4xl object-cover" />
      </div>
      <div className="container-maz mt-10 max-w-2xl space-y-6 text-lg leading-relaxed">
        {a.body.map((p, i) => (
          <p key={i} className={i === 0 ? "font-display text-2xl leading-snug" : ""}>{p}</p>
        ))}
        <p className="rounded-2xl bg-muted p-5 text-sm text-muted-foreground">Sample article for the prototype. MAZ content is for general wellbeing and isn't a substitute for professional care.</p>
      </div>
      <div className="container-maz mt-20">
        <h2 className="font-display text-3xl">Keep reading</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.id} article={r} />)}</div>
      </div>
    </article>
  );
}
