import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";

import { images } from "@/assets/images";
import { PageHeader } from "@/components/common/PageHeader";
import { ArticleCard } from "@/components/zen/ArticleCard";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/learn/")({
  head: () => ({
    meta: [
      { title: "Learn — Zen Space | MAZ" },
      { name: "description", content: "Articles, guides and resources on mental wellness, mindfulness, relationships, financial literacy, life skills and personal development." },
      { property: "og:title", content: "Learn — Zen Space" },
      { property: "og:description", content: "Articles and guides for everyday wellbeing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(q.articles()),
  component: LearnPage,
});

function LearnPage() {
  const { data: articles } = useSuspenseQuery(q.articles());
  const topics = ["All", ...Array.from(new Set(articles.map((a) => a.topic)))];
  const [topic, setTopic] = useState("All");
  const shown = topic === "All" ? articles : articles.filter((a) => a.topic === topic);
  const [lead, ...rest] = shown;

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader eyebrow="Zen Space · Learn" title="Learn at your own pace" description="Thoughtful articles, guides and resources — from mindfulness to money." tone="olive" image={images.learnSelfAwareness} />

      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by topic">
        {topics.map((t) => (
          <button
            key={t}
            onClick={() => setTopic(t)}
            aria-pressed={topic === t}
            className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors", topic === t ? "border-olive bg-olive text-olive-foreground" : "hover:bg-foreground/5")}
          >
            {t}
          </button>
        ))}
      </div>

      {lead && (
        <div className="grid gap-6 lg:grid-cols-2">
          <ArticleCard article={lead} />
          <div className="grid gap-6">
            {rest.slice(0, 2).map((a) => <ArticleCard key={a.id} article={a} layout="horizontal" />)}
          </div>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.slice(2).map((a) => <ArticleCard key={a.id} article={a} />)}
      </div>
    </div>
  );
}
