import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronLeft, Globe2, Languages, MapPin } from "lucide-react";

import { DemoNotice } from "@/components/common/DemoNotice";
import { useSignInPrompt } from "@/components/common/use-sign-in-prompt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { q } from "@/services/queries";

export const Route = createFileRoute("/zen/help/$id")({
  loader: async ({ context: { queryClient }, params }) => {
    const pro = await queryClient.ensureQueryData(q.professional(params.id));
    if (!pro) throw notFound();
    return { name: pro.name, role: pro.role };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} (demo profile) — Find Help | MAZ` : "Profile unavailable — MAZ";
    const description = loaderData ? `Demonstration profile of a ${loaderData.role.toLowerCase()} in the MAZ Find Help prototype.` : "This profile could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: ProPage,
});

function ProPage() {
  const { id } = Route.useParams();
  const { data } = useSuspenseQuery(q.professional(id));
  const p = data!;
  const prompt = useSignInPrompt();

  return (
    <div className="container-maz py-8 md:py-12">
      <Link to="/zen/help" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground"><ChevronLeft className="h-4 w-4" /> Back to directory</Link>
      <div className="mt-8 grid gap-10 md:grid-cols-[320px_1fr]">
        <div className="relative">
          <img src={p.image.src} alt={p.image.alt} className="aspect-[4/5] w-full rounded-4xl object-cover object-top shadow-lift" />
          <Badge variant="demo" className="absolute left-4 top-4">Demo profile</Badge>
        </div>
        <div className="space-y-6">
          <div>
            <p className="eyebrow text-honey">{p.role}</p>
            <h1 className="mt-2 font-display text-5xl">{p.name}</h1>
          </div>
          <DemoNotice><strong className="text-foreground">Fictional demonstration profile.</strong> This person is not real, and no credentials or verification are implied.</DemoNotice>
          <p className="text-lg leading-relaxed">{p.bio}</p>
          <div className="flex flex-wrap gap-2">{p.focusAreas.map((f) => <Badge key={f} variant="olive">{f}</Badge>)}</div>
          <ul className="grid gap-3 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2 rounded-2xl bg-card p-4 shadow-soft"><MapPin className="h-4 w-4 text-honey" />{p.location}</li>
            <li className="flex items-center gap-2 rounded-2xl bg-card p-4 shadow-soft"><Globe2 className="h-4 w-4 text-honey" />{p.sessionModes.join(" · ")}</li>
            <li className="flex items-center gap-2 rounded-2xl bg-card p-4 shadow-soft"><Languages className="h-4 w-4 text-honey" />{p.languages.join(", ")}</li>
          </ul>
          <Button size="lg" onClick={() => prompt("contact a professional")}>Request a conversation</Button>
        </div>
      </div>
    </div>
  );
}
