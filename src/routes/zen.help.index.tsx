import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";

import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHeader } from "@/components/common/PageHeader";
import { ProfessionalCard } from "@/components/zen/ProfessionalCard";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/help/")({
  head: () => ({
    meta: [
      { title: "Find Help — Zen Space | MAZ" },
      { name: "description", content: "Discover therapists, counselors, psychologists and wellness professionals. Prototype directory with demonstration profiles." },
      { property: "og:title", content: "Find Help — Zen Space" },
      { property: "og:description", content: "A directory to discover mental-wellness professionals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(q.professionals()),
  component: HelpPage,
});

function HelpPage() {
  const { data: pros } = useSuspenseQuery(q.professionals());
  const roles = ["All", ...Array.from(new Set(pros.map((p) => p.role)))];
  const [role, setRole] = useState("All");
  const shown = role === "All" ? pros : pros.filter((p) => p.role === role);

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader eyebrow="Zen Space · Find Help" title="Support, when you're ready." description="Discover therapists, counselors, psychologists and other wellness professionals." tone="olive" />
      <DemoNotice>
        <strong className="text-foreground">All profiles below are fictional demonstration content.</strong> They are not real or verified professionals. If you are in crisis or danger, please contact local emergency services right away.
      </DemoNotice>
      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by role">
        {roles.map((r) => (
          <button key={r} onClick={() => setRole(r)} aria-pressed={role === r} className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors", role === r ? "border-olive bg-olive text-olive-foreground" : "hover:bg-foreground/5")}>
            {r}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{shown.map((p) => <ProfessionalCard key={p.id} pro={p} />)}</div>
    </div>
  );
}
