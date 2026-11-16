import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";

import { SaveButton } from "@/components/common/SaveButton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Article } from "@/types";

export function ArticleCard({ article, layout = "vertical" }: { article: Article; layout?: "vertical" | "horizontal" }) {
  const horizontal = layout === "horizontal";
  return (
    <Link
      to="/zen/learn/$slug"
      params={{ slug: article.slug }}
      className={cn("group card-lift flex overflow-hidden rounded-3xl bg-card shadow-soft", horizontal ? "flex-row" : "flex-col")}
    >
      <div className={cn("relative overflow-hidden", horizontal ? "w-2/5 shrink-0" : "")}>
        <img
          src={article.image.src}
          alt={article.image.alt}
          loading="lazy"
          className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", horizontal ? "h-full" : "aspect-[3/2]")}
        />
        <SaveButton label={article.title} className="absolute right-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="olive">{article.topic}</Badge>
          <span className="text-muted-foreground">{article.kind}</span>
        </div>
        <h3 className="font-display text-xl leading-snug">{article.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-2 text-xs font-medium text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> {article.readMinutes} min read
        </span>
      </div>
    </Link>
  );
}
