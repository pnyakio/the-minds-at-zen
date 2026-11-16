import type { Tone } from "@/types";

/**
 * Maps a content "tone" to design-system classes. Keeping this in one place means
 * cards can vary colour without components hardcoding any colour values.
 */
export const toneSurface: Record<Tone, string> = {
  olive: "bg-tint-olive text-tint-olive-foreground",
  honey: "bg-tint-honey text-tint-honey-foreground",
  clay: "bg-tint-clay text-tint-clay-foreground",
  lagoon: "bg-tint-lagoon text-tint-lagoon-foreground",
  lemon: "bg-tint-lemon text-tint-lemon-foreground",
  espresso: "bg-espresso text-espresso-foreground",
  linen: "bg-muted text-foreground",
};

export const toneSolid: Record<Tone, string> = {
  olive: "bg-olive text-olive-foreground",
  honey: "bg-honey text-honey-foreground",
  clay: "bg-clay text-clay-foreground",
  lagoon: "bg-lagoon text-lagoon-foreground",
  lemon: "bg-lemon text-lemon-foreground",
  espresso: "bg-espresso text-espresso-foreground",
  linen: "bg-linen text-linen-foreground",
};

export const toneBadge: Record<Tone, "olive" | "honey" | "clay" | "lagoon" | "lemon" | "secondary"> = {
  olive: "olive",
  honey: "honey",
  clay: "clay",
  lagoon: "lagoon",
  lemon: "lemon",
  espresso: "secondary",
  linen: "secondary",
};
