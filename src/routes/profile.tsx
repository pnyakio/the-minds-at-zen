import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { FormField } from "@/components/account/AuthShell";
import { DemoNotice } from "@/components/common/DemoNotice";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Your profile — Minds at Zen" },
      { name: "description", content: "Manage your MAZ nickname, details and interests." },
      { property: "og:title", content: "Your MAZ profile" },
      { property: "og:description", content: "Manage your MAZ nickname, details and interests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(q.me()),
  component: ProfilePage,
});

const allInterests = ["Mindfulness", "Mental wellness", "Relationships", "Financial literacy", "Career growth", "Life skills", "Events", "Healing Out Loud", "Shop drops"];

function ProfilePage() {
  const { data: me } = useSuspenseQuery(q.me());
  const [interests, setInterests] = useState(me.interests);
  const toggle = (i: string) => setInterests((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  return (
    <div className="container-maz max-w-3xl space-y-8 py-8 md:py-12">
      <div className="flex items-center gap-5">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-ember font-display text-3xl text-honey-foreground">{me.nickname.charAt(0).toUpperCase()}</div>
        <div>
          <h1 className="font-display text-4xl">@{me.nickname}</h1>
          <p className="text-sm text-muted-foreground">Member since {formatDate(me.joinedAt, { month: "long", year: "numeric" })}</p>
        </div>
      </div>
      <DemoNotice>Sample profile. Changes aren't saved until accounts launch.</DemoNotice>
      <form className="space-y-6 rounded-3xl bg-card p-6 shadow-soft md:p-8" onSubmit={(e) => { e.preventDefault(); toast("Profile preview", { description: "Changes aren't saved in the prototype." }); }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="nickname" label="MAZ nickname" defaultValue={me.nickname} />
          <FormField id="fullName" label="Full name (private)" defaultValue={me.fullName} />
          <div className="sm:col-span-2"><FormField id="email" label="Email (private)" type="email" defaultValue={me.email} /></div>
        </div>
        <fieldset>
          <legend className="mb-3 font-semibold">Interests</legend>
          <div className="flex flex-wrap gap-2">
            {allInterests.map((i) => (
              <button key={i} type="button" onClick={() => toggle(i)} aria-pressed={interests.includes(i)} className={cn("rounded-full border px-3.5 py-1.5 text-sm font-semibold transition", interests.includes(i) ? "border-olive bg-olive text-olive-foreground" : "hover:bg-foreground/5")}>{i}</button>
            ))}
          </div>
        </fieldset>
        <Button type="submit">Save changes</Button>
      </form>
    </div>
  );
}
