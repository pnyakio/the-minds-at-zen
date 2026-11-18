import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";

import { images } from "@/assets/images";
import { PageHeader } from "@/components/common/PageHeader";
import { EventCard } from "@/components/zen/EventCard";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/events/")({
  head: () => ({
    meta: [
      { title: "Events — Zen Space | MAZ" },
      { name: "description", content: "Mental-wellness talks, workshops, mindfulness sessions, retreats, networking and more — MAZ-hosted and external events." },
      { property: "og:title", content: "Events — Zen Space" },
      { property: "og:description", content: "Talks, workshops, retreats and gatherings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(q.events()),
  component: EventsPage,
});

type Filter = "all" | "maz" | "external" | "online" | "free";
const filters: { v: Filter; l: string }[] = [
  { v: "all", l: "All events" },
  { v: "maz", l: "MAZ-hosted" },
  { v: "external", l: "External" },
  { v: "online", l: "Online" },
  { v: "free", l: "Free" },
];

function EventsPage() {
  const { data: events } = useSuspenseQuery(q.events());
  const [filter, setFilter] = useState<Filter>("all");
  const shown = events.filter((e) =>
    filter === "all" ? true : filter === "maz" || filter === "external" ? e.host === filter : filter === "online" ? e.format === "Online" : e.cost.free,
  );

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader eyebrow="Zen Space · Events" title="Gather, learn, grow — together." description="From quiet mindfulness mornings to retreats in the hills. MAZ-hosted and partner events, clearly labelled." tone="honey" image={images.eventRetreat} />
      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter events">
        {filters.map((f) => (
          <button key={f.v} onClick={() => setFilter(f.v)} aria-pressed={filter === f.v} className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors", filter === f.v ? "border-honey bg-honey text-honey-foreground" : "hover:bg-foreground/5")}>
            {f.l}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="rounded-3xl bg-card p-10 text-center text-muted-foreground">No events match this filter yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map((e) => <EventCard key={e.id} event={e} />)}</div>
      )}
    </div>
  );
}
