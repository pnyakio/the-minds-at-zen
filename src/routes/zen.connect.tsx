import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MessageCircle, Plus, Users } from "lucide-react";

import { images } from "@/assets/images";
import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHeader } from "@/components/common/PageHeader";
import { useSignInPrompt } from "@/components/common/use-sign-in-prompt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toneBadge, toneSurface } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/connect")({
  head: () => ({
    meta: [
      { title: "Connect — Zen Space | MAZ" },
      { name: "description", content: "Discover community spaces and conversations about everyday life, money, relationships and starting over." },
      { property: "og:title", content: "Connect — Zen Space" },
      { property: "og:description", content: "Conversations with people who get it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient } }) => Promise.all([queryClient.ensureQueryData(q.threads()), queryClient.ensureQueryData(q.spaces())]),
  component: ConnectPage,
});

function ConnectPage() {
  const { data: threads } = useSuspenseQuery(q.threads());
  const { data: spaces } = useSuspenseQuery(q.spaces());
  const prompt = useSignInPrompt();

  return (
    <div className="container-maz space-y-12 py-8 md:py-12">
      <PageHeader eyebrow="Zen Space · Connect" title="You're not the only one." description="Questions, conversations and shared experiences with people walking similar roads." tone="lagoon" image={images.communityCircle}>
        <Button className="mt-2" onClick={() => prompt("start a conversation")}><Plus /> Start a conversation</Button>
      </PageHeader>
      <DemoNotice>Sample conversations for the prototype. Community features will open with moderation and clear guidelines.</DemoNotice>

      <section>
        <h2 className="font-display text-3xl">Spaces</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {spaces.map((s) => (
            <button key={s.name} onClick={() => prompt("join a space")} className={cn("card-lift flex flex-col items-start rounded-3xl p-5 text-left", toneSurface[s.tone])}>
              <Users className="h-5 w-5" />
              <span className="mt-6 font-display text-xl leading-tight">{s.name}</span>
              <span className="mt-1 text-xs font-semibold opacity-75">{s.members} members</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-3xl">Recent conversations</h2>
        <ul className="mt-6 divide-y rounded-3xl bg-card shadow-soft">
          {threads.map((t) => (
            <li key={t.id}>
              <button onClick={() => prompt("join this conversation")} className="flex w-full flex-col gap-2 p-6 text-left transition-colors hover:bg-muted/50 md:flex-row md:items-center md:gap-6">
                <div className="flex-1 space-y-1.5">
                  <Badge variant={toneBadge[t.tone]}>{t.space}</Badge>
                  <h3 className="font-display text-xl">{t.title}</h3>
                  <p className="line-clamp-1 text-sm text-muted-foreground">{t.preview}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" />{t.replies}</span>
                  <span>{t.lastActive}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
