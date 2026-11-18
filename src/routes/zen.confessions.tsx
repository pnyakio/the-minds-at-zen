import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { EyeOff, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ConfessionCard } from "@/components/zen/ConfessionCard";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/confessions")({
  head: () => ({
    meta: [
      { title: "Confessions — Zen Space | MAZ" },
      { name: "description", content: "Short, honest confessions shared anonymously or with a MAZ nickname — and met with kindness." },
      { property: "og:title", content: "Confessions — Zen Space" },
      { property: "og:description", content: "Say it anonymously. Be met with kindness." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(q.confessions()),
  component: ConfessionsPage,
});

const MAX = 280;

function ConfessionsPage() {
  const { data: confessions } = useSuspenseQuery(q.confessions());
  const [text, setText] = useState("");
  const [identity, setIdentity] = useState<"anonymous" | "nickname">("anonymous");

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader eyebrow="Zen Space · Confessions" title="Say it. Set it down." description="Short, honest things you've been carrying. Shorter than a story, lighter to share." tone="lemon" />

      <section className="grid gap-8 lg:grid-cols-[380px_1fr]">
        {/* Composer (prototype only) */}
        <form
          className="h-fit space-y-4 rounded-3xl bg-card p-6 shadow-soft lg:sticky lg:top-36"
          onSubmit={(e) => {
            e.preventDefault();
            toast("Nothing was posted", { description: "Confessions are a preview. Your words weren't sent or saved." });
            setText("");
          }}
        >
          <h2 className="font-display text-2xl">Write a confession</h2>
          <label htmlFor="confession" className="sr-only">Your confession</label>
          <Textarea id="confession" value={text} onChange={(e) => setText(e.target.value.slice(0, MAX))} rows={5} placeholder="Something I've never said out loud…" className="resize-none rounded-2xl" />
          <p className="text-right text-xs text-muted-foreground">{text.length}/{MAX}</p>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Post as</legend>
            <div className="grid grid-cols-2 gap-2">
              {([
                { v: "anonymous", l: "Anonymous", icon: EyeOff },
                { v: "nickname", l: "My nickname", icon: UserRound },
              ] as const).map(({ v, l, icon: Icon }) => (
                <button key={v} type="button" onClick={() => setIdentity(v)} aria-pressed={identity === v} className={cn("flex items-center justify-center gap-2 rounded-2xl border p-3 text-sm font-semibold transition", identity === v ? "border-honey bg-tint-honey text-tint-honey-foreground" : "hover:bg-foreground/5")}>
                  <Icon className="h-4 w-4" /> {l}
                </button>
              ))}
            </div>
            {identity === "nickname" && <p className="mt-2 text-xs text-muted-foreground">Will use your MAZ nickname once accounts launch.</p>}
          </fieldset>
          <Button type="submit" className="w-full" disabled={!text.trim()}>Release it</Button>
          <DemoNotice>Preview only: nothing is posted or stored. Before launch, confessions will be moderated to keep everyone safe.</DemoNotice>
        </form>

        <div className="columns-1 gap-5 space-y-5 md:columns-2">
          {confessions.map((c, i) => <ConfessionCard key={c.id} confession={c} index={i} />)}
        </div>
      </section>
    </div>
  );
}
