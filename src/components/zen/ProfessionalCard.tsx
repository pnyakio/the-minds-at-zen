import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Professional } from "@/types";

export function ProfessionalCard({ pro }: { pro: Professional }) {
  return (
    <article className="card-lift flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft">
      <div className="relative">
        <img src={pro.image.src} alt={pro.image.alt} loading="lazy" className="aspect-[4/4] w-full object-cover object-top" />
        <Badge variant="demo" className="absolute left-3 top-3">Demo profile</Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-display text-xl">{pro.name}</h3>
          <p className="text-sm font-semibold text-honey">{pro.role}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {pro.focusAreas.map((f) => (
            <Badge key={f} variant="secondary">{f}</Badge>
          ))}
        </div>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{pro.location}</p>
        <Button asChild variant="outline" size="sm" className="mt-auto">
          <Link to="/zen/help/$id" params={{ id: pro.id }}>View profile</Link>
        </Button>
      </div>
    </article>
  );
}
