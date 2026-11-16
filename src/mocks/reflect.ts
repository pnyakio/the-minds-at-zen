import type { GrowTrack, ReflectionEntry, ReflectionPrompt } from "@/types";

export const reflectionPrompts: ReflectionPrompt[] = [
  { id: "r1", kind: "Daily reflection", prompt: "What is one thing you're carrying today that you could set down, even for a moment?", hint: "It can be small." },
  { id: "r2", kind: "Daily reflection", prompt: "Who made today a little lighter, and did they know it?" },
  { id: "r3", kind: "Daily reflection", prompt: "What did you learn about yourself this week?" },
  { id: "r4", kind: "Mindfulness", prompt: "Pause. Name five things you can see, four you can hear and three you can feel.", hint: "Take your time." },
  { id: "r5", kind: "Mindfulness", prompt: "Breathe in for four, hold for four, out for six. Repeat three times. What shifted?" },
  { id: "r6", kind: "Daily reflection", prompt: "If your future self could send you one sentence today, what would it be?" },
];

export const sampleReflections: ReflectionEntry[] = [
  { id: "h1", date: "2026-11-14", prompt: "Who made today a little lighter?", text: "My sister sent a voice note just to check in. I didn't realise how much I needed it.", mood: "Grateful" },
  { id: "h2", date: "2026-11-11", prompt: "What did you learn about yourself this week?", text: "I get irritable when I skip lunch. Not everything is a deep emotional problem — sometimes I'm just hungry.", mood: "Amused" },
  { id: "h3", date: "2026-11-07", prompt: "What could you set down today?", text: "The idea that I need to reply to everyone immediately.", mood: "Calm" },
];

export const growTracks: GrowTrack[] = [
  { id: "g1", title: "Your first emergency fund", area: "Financial literacy", summary: "A step-by-step plan to build a small safety net — even on a tight budget.", steps: ["Pick a starter goal", "Automate a small amount", "Protect it from ‘wants’", "Celebrate milestones"], minutes: 20, tone: "honey" },
  { id: "g2", title: "Setting boundaries kindly", area: "Relationships", summary: "Learn to protect your energy without guilt or long explanations.", steps: ["Notice where you feel drained", "Practise short scripts", "Hold the line with warmth"], minutes: 15, tone: "clay" },
  { id: "g3", title: "Speaking up in meetings", area: "Communication", summary: "Simple ways to share your ideas with more confidence at work or school.", steps: ["Prepare one point", "Use a clear opener", "Follow up in writing"], minutes: 12, tone: "lagoon" },
  { id: "g4", title: "Finding your career direction", area: "Career growth", summary: "Reflect on your strengths and values to choose your next step with intention.", steps: ["Map your energy", "Name your values", "Test small experiments"], minutes: 25, tone: "olive" },
  { id: "g5", title: "Adulting basics", area: "Life skills", summary: "Payslips, leases, insurance and other things school forgot to teach.", steps: ["Read your payslip", "Understand a lease", "Basic insurance terms"], minutes: 18, tone: "lemon" },
  { id: "g6", title: "Knowing your triggers", area: "Self-awareness", summary: "Notice what sets you off — and create a pause before reacting.", steps: ["Track moments of tension", "Spot the pattern", "Build a pause ritual"], minutes: 15, tone: "olive" },
  { id: "g7", title: "Building habits that stick", area: "Personal development", summary: "Small, kind changes you can actually keep.", steps: ["Start tiny", "Attach to an existing habit", "Track without judging"], minutes: 10, tone: "honey" },
];
