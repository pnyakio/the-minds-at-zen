import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PenLine } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { useSignInPrompt } from "@/components/common/use-sign-in-prompt";
import { Button } from "@/components/ui/button";
import { StoryCard } from "@/components/zen/StoryCard";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";
import type { StoryFormat } from "@/types";

export const Route = createFileRoute("/zen/healing-out-loud/")({
  head: () => ({
    meta: [
      { title: "Healing Out Loud — Zen Space | MAZ" },
      { name: "description", content: "Real experiences and the lessons people wish someone had shared with them earlier. Healing Out Loud, I Wish I Knew…, and What Life Taught Me." },
      { property: "og:title", content: "Healing Out Loud — Zen Space" },
      { property: "og:description", content: "Stories and lessons people wish they'd heard sooner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(q.stories()),
  component: StoriesPage,
});

const formats: ("All" | StoryFormat)[] = ["All", "Healing Out Loud", "I Wish I Knew…", "What Life Taught Me"];

function StoriesPage() {
  const { data: stories } = useSuspenseQuery(q.stories());
  const [format, setFormat] = useState<(typeof formats)[number]>("All");
  const prompt = useSignInPrompt();
  const shown = format === "All" ? stories : stories.filter((s) => s.format === format);
  const [featured, ...rest] = shown;

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader
        eyebrow="Zen Space · A MAZ signature"
        title={<>Healing <em>Out Loud</em></>}
        description="Experiences, lessons and insights people wish someone had shared with them earlier. Shared by people — not presented as professional advice."
        tone="clay"
      >
        <Button variant="default" className="mt-2" onClick={() => prompt("share your story")}><PenLine /> Share your story</Button>
      </PageHeader>

      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by format">
        {formats.map((f) => (
          <button key={f} onClick={() => setFormat(f)} aria-pressed={format === f} className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors", format === f ? "border-clay bg-clay text-clay-foreground" : "hover:bg-foreground/5")}>
            {f}
          </button>
        ))}
      </div>

      {featured && <StoryCard story={featured} featured />}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((s) => <StoryCard key={s.id} story={s} />)}
      </div>
    </div>
  );
}
