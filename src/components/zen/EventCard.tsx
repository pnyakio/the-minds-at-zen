import { Link } from "@tanstack/react-router";
import { CalendarDays, Clock, Globe2, MapPin } from "lucide-react";

import { PriceTag } from "@/components/shop/PriceTag";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { MazEvent } from "@/types";

export function HostBadge({ host }: { host: MazEvent["host"] }) {
  return host === "maz" ? (
    <Badge variant="solid">MAZ-hosted</Badge>
  ) : (
    <Badge variant="outline" className="border-dashed bg-background/80 backdrop-blur">External event</Badge>
  );
}

export function EventCard({ event }: { event: MazEvent }) {
  const d = new Date(event.date);
  return (
    <article className="group card-lift flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft">
      <div className="relative overflow-hidden">
        <img src={event.image.src} alt={event.image.alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute left-3 top-3"><HostBadge host={event.host} /></div>
        <div className="absolute bottom-3 right-3 flex flex-col items-center rounded-2xl bg-background px-3 py-1.5 text-center shadow-soft">
          <span className="text-[0.65rem] font-bold uppercase tracking-wider text-clay">{formatDate(event.date, { month: "short" })}</span>
          <span className="font-display text-2xl leading-none">{d.getDate()}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="eyebrow text-muted-foreground">{event.category}</p>
        <h3 className="font-display text-xl leading-snug">{event.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{event.summary}</p>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" />{formatDate(event.date, { weekday: "short", day: "numeric", month: "short" })}</li>
          <li className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{event.startTime}–{event.endTime}</li>
          <li className="flex items-center gap-1.5">{event.format === "Online" ? <Globe2 className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}{event.format}</li>
          <li className="truncate">{event.speaker ?? event.organizer}</li>
        </ul>
        <div className="mt-auto flex items-center justify-between border-t pt-4">
          {event.cost.free ? <Badge variant="olive">Free</Badge> : <PriceTag price={event.cost.price} className="text-sm" />}
          <Button asChild size="sm" variant="outline">
            <Link to="/zen/events/$id" params={{ id: event.id }}>View details</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
