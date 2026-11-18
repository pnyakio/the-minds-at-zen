import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Clock } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { useSignInPrompt } from "@/components/common/use-sign-in-prompt";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { toneSurface } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/grow")({
  head: () => ({
    meta: [
      { title: "Grow — Zen Space | MAZ" },
      { name: "description", content: "Practical everyday growth: financial literacy, life skills, career growth, communication, relationships and self-awareness." },
      { property: "og:title", content: "Grow — Zen Space" },
      { property: "og:description", content: "Small, practical steps for everyday growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(q.growTracks()),
  component: GrowPage,
});

function GrowPage() {
  const { data: tracks } = useSuspenseQuery(q.growTracks());
  const areas = ["All", ...Array.from(new Set(tracks.map((t) => t.area)))];
  const [area, setArea] = useState("All");
  const prompt = useSignInPrompt();
  const shown = area === "All" ? tracks : tracks.filter((t) => t.area === area);

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader eyebrow="Zen Space · Grow" title="Small steps. Real change." description="Short, practical tracks for the skills life actually asks of us." tone="honey" />
      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by area">
        {areas.map((a) => (
          <button key={a} onClick={() => setArea(a)} aria-pressed={area === a} className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors", area === a ? "border-primary bg-primary text-primary-foreground" : "hover:bg-foreground/5")}>{a}</button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <Collapsible key={t.id} className={cn("flex flex-col rounded-3xl p-6", toneSurface[t.tone])}>
            <p className="eyebrow opacity-75">{t.area}</p>
            <h2 className="mt-3 font-display text-2xl leading-tight">{t.title}</h2>
            <p className="mt-2 text-sm opacity-85">{t.summary}</p>
            <CollapsibleContent className="mt-4">
              <ol className="space-y-2">
                {t.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 rounded-2xl bg-background/40 p-3 text-sm"><span className="font-display text-lg">{i + 1}</span>{s}</li>
                ))}
              </ol>
              <Button size="sm" className="mt-4" onClick={() => prompt("track your progress")}>Start this track</Button>
            </CollapsibleContent>
            <div className="mt-auto flex items-center justify-between pt-6">
              <span className="flex items-center gap-1.5 text-xs font-semibold opacity-75"><Clock className="h-3.5 w-3.5" />{t.minutes} min</span>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm" className="border-current/30">See the steps</Button>
              </CollapsibleTrigger>
            </div>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
