import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

/**
 * Browsing never needs an account. Actions that will eventually need one (saving,
 * registering, posting) call this to explain that clearly instead of blocking the user.
 */
export function useSignInPrompt() {
  const navigate = useNavigate();
  return (action: string) =>
    toast(`You'll need a MAZ account to ${action}`, {
      description: "Accounts are coming soon. Everything else stays open to explore.",
      action: { label: "Log in", onClick: () => navigate({ to: "/login" }) },
    });
}
