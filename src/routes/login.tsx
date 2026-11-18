import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { AuthShell, FormField } from "@/components/account/AuthShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — Minds at Zen" },
      { name: "description", content: "Log in to your MAZ account for Zen Space and MAZ Shop." },
      { property: "og:title", content: "Log in — Minds at Zen" },
      { property: "og:description", content: "One account for Zen Space and MAZ Shop." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to pick up where you left off." footer={<>New to MAZ? <Link to="/signup" className="font-semibold text-foreground underline">Create an account</Link></>}>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast("Accounts are coming soon", { description: "Log in isn't live yet — keep exploring freely." }); }}>
        <FormField id="email" label="Email" type="email" autoComplete="email" required />
        <FormField id="password" label="Password" type="password" autoComplete="current-password" required />
        <div className="flex justify-end"><Link to="/forgot-password" className="text-sm font-semibold underline decoration-honey underline-offset-4">Forgot password?</Link></div>
        <Button type="submit" size="lg" className="w-full">Log in</Button>
      </form>
    </AuthShell>
  );
}
