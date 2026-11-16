import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        outline: "border-foreground/20 text-foreground",
        olive: "border-transparent bg-tint-olive text-tint-olive-foreground",
        honey: "border-transparent bg-tint-honey text-tint-honey-foreground",
        clay: "border-transparent bg-tint-clay text-tint-clay-foreground",
        lagoon: "border-transparent bg-tint-lagoon text-tint-lagoon-foreground",
        lemon: "border-transparent bg-tint-lemon text-tint-lemon-foreground",
        solid: "border-transparent bg-honey text-honey-foreground",
        comingSoon: "border-dashed border-clay/60 bg-tint-clay text-tint-clay-foreground uppercase tracking-wider text-[0.65rem]",
        demo: "border-dashed border-foreground/30 bg-background/80 text-muted-foreground backdrop-blur",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
