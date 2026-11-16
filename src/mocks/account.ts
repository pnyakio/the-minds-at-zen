import { siteConfig } from "@/config/site";
import type { MazNotification, MazUser, Order } from "@/types";

/** Demo user for the prototype account screens. No real account system exists yet. */
export const demoUser: MazUser = {
  id: "u-demo",
  nickname: "zenwanderer",
  fullName: "Demo Member",
  email: "demo@mindsatzen.example",
  interests: ["Mindfulness", "Financial literacy", "Relationships", "Events"],
  joinedAt: "2026-09-01",
};

export const notifications: MazNotification[] = [
  { id: "n1", title: "New story in Healing Out Loud", body: "‘Walking back to myself’ was just shared.", ago: "2h", read: false },
  { id: "n2", title: "Event reminder", body: "Sunday Morning Mindfulness starts in 3 days.", ago: "1d", read: false },
  { id: "n3", title: "Your reflection streak", body: "You've reflected 3 times this week. Lovely.", ago: "3d", read: true },
];

export const orders: Order[] = [
  {
    id: "MAZ-1042",
    placedAt: "2026-10-30",
    status: "Delivered",
    items: [
      { name: "The Grove Hoodie", quantity: 1 },
      { name: "The Everyday Tote", quantity: 1 },
    ],
    total: { amount: 6300, currency: siteConfig.currency, isPlaceholder: true },
  },
];

export const savedArticleSlugs = ["five-minute-mindfulness", "budgeting-without-guilt"];
export const savedStorySlugs = ["walking-back-to-myself"];
export const upcomingEventIds = ["e-morning-mindfulness", "e-healing-out-loud-live"];
