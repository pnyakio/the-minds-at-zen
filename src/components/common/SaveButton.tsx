import { Bookmark } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSignInPrompt } from "./use-sign-in-prompt";

export function SaveButton({ label, className }: { label: string; className?: string }) {
  const prompt = useSignInPrompt();
  return (
    <Button
      variant="secondary"
      size="icon"
      className={cn("h-9 w-9 bg-background/85 backdrop-blur hover:bg-background", className)}
      aria-label={`Save ${label}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        prompt("save this");
      }}
    >
      <Bookmark />
    </Button>
  );
}
