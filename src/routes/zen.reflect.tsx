import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Lock, RefreshCw, Wind } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { images } from "@/assets/images";
import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHeader } from "@/components/common/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";
import type { ReflectionEntry } from "@/types";

export const Route = createFileRoute("/zen/reflect")({
  head: () => ({
    meta: [
      { title: "Reflect — Zen Space | MAZ" },
      { name: "description", content: "Daily reflection prompts, mindfulness exercises and a private journal. Reflections are private by default." },
      { property: "og:title", content: "Reflect — Zen Space" },
      { property: "og:description", content: "A private space for daily reflection and journaling." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => Promise.all([queryClient.ensureQueryData(q.prompts()), queryClient.ensureQueryData(q.myReflections())]),
  component: ReflectPage,
});

const moods = ["Calm", "Grateful", "Tender", "Tired", "Hopeful", "Heavy"];

function ReflectPage() {
  const { data: prompts } = useSuspenseQuery(q.prompts());
  const { data: sample } = useSuspenseQuery(q.myReflections());
  const daily = prompts.filter((p) => p.kind === "Daily reflection");
  const mindful = prompts.filter((p) => p.kind === "Mindfulness");
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [mood, setMood] = useState<string>();
  // Session-only history: entries vanish on refresh. No reflections are stored anywhere yet.
  const [history, setHistory] = useState<ReflectionEntry[]>(sample);
  const prompt = daily[idx % daily.length]!;

  const save = () => {
    setHistory((h) => [{ id: crypto.randomUUID(), date: new Date().toISOString(), prompt: prompt.prompt, text, mood: mood ?? "—" }, ...h]);
    setText("");
    setMood(undefined);
    toast("Added to this session's history", { description: "Prototype: it disappears when you leave the page." });
  };

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader eyebrow="Zen Space · Reflect" title="A quiet page, just for you." description="Daily prompts, gentle mindfulness and a journal that stays private." tone="clay" image={images.journaling} />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-5 rounded-4xl bg-card p-6 shadow-soft md:p-8" aria-labelledby="today">
          <div className="flex items-center justify-between">
            <Badge variant="clay">Today's prompt</Badge>
            <Button variant="ghost" size="sm" onClick={() => setIdx((i) => i + 1)}><RefreshCw /> Another prompt</Button>
          </div>
          <h2 id="today" className="font-display text-3xl leading-snug">{prompt.prompt}</h2>
          {prompt.hint && <p className="text-sm text-muted-foreground">{prompt.hint}</p>}
          <label htmlFor="journal" className="sr-only">Your reflection</label>
          <Textarea id="journal" rows={8} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write freely. No one else will see this." className="resize-none rounded-2xl border-dashed bg-background font-display text-lg leading-relaxed" />
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">How are you feeling?</legend>
            <div className="flex flex-wrap gap-2">
              {moods.map((m) => (
                <button key={m} type="button" onClick={() => setMood(m)} aria-pressed={mood === m} className={cn("rounded-full border px-3.5 py-1.5 text-sm font-semibold transition", mood === m ? "border-clay bg-clay text-clay-foreground" : "hover:bg-foreground/5")}>{m}</button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Lock className="h-3.5 w-3.5" /> Private by default</span>
            <Button onClick={save} disabled={!text.trim()}>Keep this reflection</Button>
          </div>
          <DemoNotice>Prototype: reflections aren't saved anywhere and disappear when you leave this page.</DemoNotice>
        </section>

        <div className="space-y-5">
          <section className="rounded-4xl bg-tint-lagoon p-6 text-tint-lagoon-foreground">
            <h2 className="flex items-center gap-2 font-display text-2xl"><Wind className="h-5 w-5" /> Mindful minute</h2>
            <ul className="mt-4 space-y-3">
              {mindful.map((m) => <li key={m.id} className="rounded-2xl bg-background/40 p-4 text-sm">{m.prompt}</li>)}
            </ul>
          </section>
          <section className="rounded-4xl bg-card p-6 shadow-soft">
            <h2 className="font-display text-2xl">Your reflections</h2>
            <p className="text-xs text-muted-foreground">Sample history</p>
            <ul className="mt-4 space-y-4">
              {history.map((h) => (
                <li key={h.id} className="border-l-2 border-honey pl-4">
                  <p className="text-xs font-semibold text-muted-foreground">{formatDate(h.date)} · {h.mood}</p>
                  <p className="mt-1 text-sm italic text-muted-foreground">{h.prompt}</p>
                  <p className="mt-1 text-sm">{h.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
