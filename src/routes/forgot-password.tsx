import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { AuthShell, FormField } from "@/components/account/AuthShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset your password — Minds at Zen" },
      { name: "description", content: "Reset the password for your MAZ account." },
      { property: "og:title", content: "Reset your password — Minds at Zen" },
      { property: "og:description", content: "Reset the password for your MAZ account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ForgotPage,
});

function ForgotPage() {
  return (
    <AuthShell title="Forgot your password?" subtitle="It happens. Enter your email and we'll send a reset link." footer={<Link to="/login" className="font-semibold text-foreground underline">Back to log in</Link>}>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast("Password reset is coming soon", { description: "No email was sent — this is a preview." }); }}>
        <FormField id="email" label="Email" type="email" autoComplete="email" required />
        <Button type="submit" size="lg" className="w-full">Send reset link</Button>
      </form>
    </AuthShell>
  );
}
