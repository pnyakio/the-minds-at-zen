import { createFileRoute } from "@tanstack/react-router";
import { Monitor, Moon, Sun } from "lucide-react";

import { DemoNotice } from "@/components/common/DemoNotice";
import { Switch } from "@/components/ui/switch";
import { useTheme, type ThemePreference } from "@/lib/theme/theme-provider";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Minds at Zen" },
      { name: "description", content: "Choose light or dark mode and manage notification, profile and privacy preferences." },
      { property: "og:title", content: "Settings — Minds at Zen" },
      { property: "og:description", content: "Theme, notifications, profile and privacy preferences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SettingsPage,
});

const themes: { v: ThemePreference; l: string; d: string; icon: typeof Sun }[] = [
  { v: "light", l: "Light", d: "Warm cream and honey", icon: Sun },
  { v: "dark", l: "Dark", d: "Deep espresso night", icon: Moon },
  { v: "system", l: "System", d: "Follow your device", icon: Monitor },
];

function SettingsPage() {
  const { preference, setPreference } = useTheme();

  return (
    <div className="container-maz max-w-3xl space-y-8 py-8 md:py-12">
      <div>
        <p className="eyebrow text-honey">Settings</p>
        <h1 className="mt-2 font-display text-5xl">Make MAZ yours.</h1>
      </div>

      <section className="space-y-4 rounded-3xl bg-card p-6 shadow-soft md:p-8" aria-labelledby="appearance">
        <h2 id="appearance" className="font-display text-2xl">Appearance</h2>
        <div role="radiogroup" aria-label="Theme" className="grid gap-3 sm:grid-cols-3">
          {themes.map(({ v, l, d, icon: Icon }) => (
            <button
              key={v}
              role="radio"
              aria-checked={preference === v}
              onClick={() => setPreference(v)}
              className={cn("flex flex-col items-start gap-3 rounded-2xl border-2 p-4 text-left transition", preference === v ? "border-honey bg-tint-honey text-tint-honey-foreground" : "border-border hover:border-foreground/30")}
            >
              <Icon className="h-5 w-5" />
              <span><span className="block font-semibold">{l}</span><span className="text-xs opacity-75">{d}</span></span>
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Saved on this device.</p>
      </section>

      <DemoNotice>The settings below are previews and aren't saved yet.</DemoNotice>

      <ToggleGroup title="Notifications" items={[
        { id: "n-events", l: "Event reminders", d: "A nudge before events you're interested in", on: true },
        { id: "n-stories", l: "New Healing Out Loud stories", d: "A weekly round-up", on: true },
        { id: "n-shop", l: "Shop drops", d: "When new pieces or affirmation cards launch", on: false },
      ]} />
      <ToggleGroup title="Profile" items={[
        { id: "p-nickname", l: "Show my nickname on stories by default", d: "You can still choose anonymous each time", on: false },
        { id: "p-interests", l: "Personalise Zen Space using my interests", d: "", on: true },
      ]} />
      <ToggleGroup title="Privacy" items={[
        { id: "pr-reflect", l: "Keep reflections private", d: "Reflections are always private by default", on: true },
        { id: "pr-anon", l: "Post confessions anonymously by default", d: "", on: true },
        { id: "pr-analytics", l: "Help improve MAZ with anonymous usage data", d: "", on: false },
      ]} />
    </div>
  );
}

function ToggleGroup({ title, items }: { title: string; items: { id: string; l: string; d: string; on: boolean }[] }) {
  return (
    <section className="rounded-3xl bg-card p-6 shadow-soft md:p-8">
      <h2 className="font-display text-2xl">{title}</h2>
      <ul className="mt-4 divide-y">
        {items.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-6 py-4">
            <label htmlFor={i.id} className="cursor-pointer">
              <span className="block font-semibold">{i.l}</span>
              {i.d && <span className="text-sm text-muted-foreground">{i.d}</span>}
            </label>
            <Switch id={i.id} defaultChecked={i.on} />
          </li>
        ))}
      </ul>
    </section>
  );
}
