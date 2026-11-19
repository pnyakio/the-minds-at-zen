import { Link } from "@tanstack/react-router";
import { Quote } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Story, StoryFormat } from "@/types";

const formatTone: Record<StoryFormat, { badge: "clay" | "honey" | "lagoon"; surface: string }> = {
  "Healing Out Loud": { badge: "clay", surface: "bg-tint-clay text-tint-clay-foreground" },
  "I Wish I Knew…": { badge: "honey", surface: "bg-tint-honey text-tint-honey-foreground" },
  "What Life Taught Me": { badge: "lagoon", surface: "bg-tint-lagoon text-tint-lagoon-foreground" },
};

export function StoryCard({ story, featured }: { story: Story; featured?: boolean }) {
  const tone = formatTone[story.format];
  return (
    <Link
      to="/zen/healing-out-loud/$slug"
      params={{ slug: story.slug }}
      className={cn("group card-lift flex flex-col overflow-hidden rounded-3xl", story.image ? "bg-card shadow-soft" : tone.surface, featured && "md:flex-row")}
    >
      {story.image ? (
        <div className={cn("overflow-hidden", featured && "md:w-1/2")}>
          <img src={story.image.src} alt={story.image.alt} loading="lazy" className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", featured ? "aspect-[4/3] md:h-full" : "aspect-[16/10]")} />
        </div>
      ) : (
        <Quote className="m-6 mb-0 h-10 w-10 opacity-40" aria-hidden />
      )}
      <div className={cn("flex flex-1 flex-col gap-3 p-6", featured && "md:justify-center md:p-10")}>
        <div className="flex flex-wrap gap-2">
          <Badge variant={tone.badge}>{story.format}</Badge>
          <Badge variant="outline">{story.theme}</Badge>
        </div>
        <h3 className={cn("font-display leading-tight", featured ? "text-3xl md:text-4xl" : "text-2xl")}>{story.title}</h3>
        <p className={cn("text-sm", story.image ? "text-muted-foreground" : "opacity-80", featured && "md:text-base")}>{story.intro}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs font-medium opacity-80">
          <span>by {story.authorNickname}</span>
          <span>{story.readMinutes} min</span>
        </div>
      </div>
    </Link>
  );
}
