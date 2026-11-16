import { Heart } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import type { Confession } from "@/types";

const tones = ["bg-tint-lemon text-tint-lemon-foreground", "bg-tint-clay text-tint-clay-foreground", "bg-tint-lagoon text-tint-lagoon-foreground", "bg-tint-olive text-tint-olive-foreground"];

export function ConfessionCard({ confession, index }: { confession: Confession; index: number }) {
  const [hugged, setHugged] = useState(false);
  return (
    <article className={cn("flex break-inside-avoid flex-col gap-4 rounded-3xl p-6", tones[index % tones.length])}>
      <p className="font-display text-xl leading-snug">“{confession.text}”</p>
      <div className="flex items-center justify-between text-xs font-semibold opacity-80">
        <span>
          {confession.postedAs === "anonymous" ? "Anonymous" : `@${confession.nickname}`} · {confession.postedAgo} · {confession.mood}
        </span>
        <button
          onClick={() => setHugged((h) => !h)}
          aria-pressed={hugged}
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors hover:bg-background/50"
          aria-label={hugged ? "Remove hug" : "Send a hug"}
        >
          <Heart className={cn("h-4 w-4", hugged && "fill-current")} />
          {confession.hugs + (hugged ? 1 : 0)}
        </button>
      </div>
    </article>
  );
}
