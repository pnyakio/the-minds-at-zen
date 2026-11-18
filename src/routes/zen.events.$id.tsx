import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CalendarDays, ChevronLeft, Clock, ExternalLink, Globe2, MapPin, Mic2, Users } from "lucide-react";

import { DemoNotice } from "@/components/common/DemoNotice";
import { useSignInPrompt } from "@/components/common/use-sign-in-prompt";
import { PriceTag } from "@/components/shop/PriceTag";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HostBadge } from "@/components/zen/EventCard";
import { formatDate } from "@/lib/format";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/events/$id")({
  loader: async ({ context: { queryClient }, params }) => {
    const event = await queryClient.ensureQueryData(q.event(params.id));
    if (!event) throw notFound();
    return { title: event.title, summary: event.summary };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Events | MAZ` : "Event unavailable — MAZ";
    const description = loaderData?.summary ?? "This event could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: EventPage,
});

function EventPage() {
  const { id } = Route.useParams();
  const { data } = useSuspenseQuery(q.event(id));
  const e = data!;
  const prompt = useSignInPrompt();
  const external = e.host === "external";

  return (
    <div className="container-maz py-8 md:py-12">
      <Link to="/zen/events" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground"><ChevronLeft className="h-4 w-4" /> All events</Link>
      <div className="mt-6 overflow-hidden rounded-4xl">
        <img src={e.image.src} alt={e.image.alt} className="aspect-[21/9] w-full object-cover" />
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2"><HostBadge host={e.host} /><Badge variant="outline">{e.category}</Badge></div>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">{e.title}</h1>
          <p className="text-xl text-muted-foreground">{e.summary}</p>
          {e.description.map((p, i) => <p key={i} className="text-lg leading-relaxed">{p}</p>)}
          {e.agenda && (
            <div className="rounded-3xl bg-card p-6 shadow-soft">
              <h2 className="font-display text-2xl">What to expect</h2>
              <ol className="mt-4 space-y-3">
                {e.agenda.map((a, i) => (
                  <li key={a} className="flex items-center gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tint-honey font-semibold text-tint-honey-foreground">{i + 1}</span>{a}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
        <aside className="h-fit space-y-5 rounded-3xl bg-tint-honey p-6 text-tint-honey-foreground lg:sticky lg:top-36">
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><CalendarDays className="h-4 w-4 shrink-0" />{formatDate(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 shrink-0" />{e.startTime} – {e.endTime} (EAT)</li>
            <li className="flex gap-3">{e.format === "Online" ? <Globe2 className="h-4 w-4 shrink-0" /> : <MapPin className="h-4 w-4 shrink-0" />}{e.location}</li>
            <li className="flex gap-3"><Users className="h-4 w-4 shrink-0" />Organised by {e.organizer}</li>
            {e.speaker && <li className="flex gap-3"><Mic2 className="h-4 w-4 shrink-0" />{e.speaker}</li>}
          </ul>
          <div className="border-t border-current/15 pt-4 text-lg">{e.cost.free ? <span className="font-semibold">Free</span> : <PriceTag price={e.cost.price} />}</div>
          {external ? (
            <Button className="w-full" variant="default" onClick={() => prompt("visit the organiser's page")}>Organiser's page <ExternalLink /></Button>
          ) : (
            <Button className="w-full" onClick={() => prompt("register for this event")}>Register interest</Button>
          )}
          <DemoNotice className="bg-background/50">
            {external ? "Externally organised. Registration will be handled by the organiser." : "Registration isn't live yet — this is a preview."}
          </DemoNotice>
        </aside>
      </div>
    </div>
  );
}
