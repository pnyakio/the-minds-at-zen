import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { AuthShell, FormField } from "@/components/account/AuthShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create your MAZ account — Minds at Zen" },
      { name: "description", content: "Join Minds at Zen with one account for Zen Space and MAZ Shop." },
      { property: "og:title", content: "Join Minds at Zen" },
      { property: "og:description", content: "One account for Zen Space and MAZ Shop." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  return (
    <AuthShell title="Join MAZ" subtitle="Save articles, keep private reflections, follow events and track orders." footer={<>Already have an account? <Link to="/login" className="font-semibold text-foreground underline">Log in</Link></>}>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast("Accounts are coming soon", { description: "Sign up isn't live yet. Thanks for your interest!" }); }}>
        <FormField id="nickname" label="MAZ nickname" placeholder="How the community will see you" autoComplete="nickname" required />
        <FormField id="email" label="Email" type="email" autoComplete="email" required />
        <FormField id="password" label="Password" type="password" autoComplete="new-password" minLength={8} required />
        <p className="text-xs text-muted-foreground">You can always post anonymously — your nickname is only shown when you choose.</p>
        <Button type="submit" size="lg" className="w-full">Create account</Button>
      </form>
    </AuthShell>
  );
}
