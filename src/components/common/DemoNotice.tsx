import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Dashed notice that marks prototype or demonstration content. */
export function DemoNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div role="note" className={cn("flex items-start gap-3 rounded-2xl border border-dashed border-foreground/25 bg-card/60 px-4 py-3 text-sm text-muted-foreground", className)}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-honey" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
