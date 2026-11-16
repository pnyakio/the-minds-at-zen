import { images } from "@/assets/images";
import type { CommunityThread, Professional } from "@/types";

export const communitySpaces = [
  { name: "Starting over", members: "1.2k", tone: "olive" as const },
  { name: "Money & me", members: "860", tone: "honey" as const },
  { name: "Young & figuring it out", members: "2.4k", tone: "clay" as const },
  { name: "Parents & families", members: "640", tone: "lagoon" as const },
];

export const threads: CommunityThread[] = [
  { id: "t1", title: "How do you rest without feeling guilty?", preview: "I take a day off and spend the whole time thinking about what I should be doing…", space: "Young & figuring it out", replies: 48, tone: "clay", lastActive: "12 min ago" },
  { id: "t2", title: "First month tracking my spending — what surprised you?", preview: "I didn't realise how much I spend on delivery when I'm stressed.", space: "Money & me", replies: 31, tone: "honey", lastActive: "1 hr ago" },
  { id: "t3", title: "Moved to a new city and feeling isolated", preview: "Any tips for making friends as an adult? Everyone seems to already have their circles.", space: "Starting over", replies: 67, tone: "olive", lastActive: "3 hrs ago" },
  { id: "t4", title: "Talking to teenagers about mental health", preview: "My 15-year-old shuts down whenever I ask how she's doing. What's worked for you?", space: "Parents & families", replies: 22, tone: "lagoon", lastActive: "5 hrs ago" },
];

/** Demonstration profiles only. These people are fictional and unverified. */
export const professionals: Professional[] = [
  {
    id: "pro-amina",
    name: "Amina Otieno",
    role: "Counselor",
    focusAreas: ["Anxiety", "Life transitions", "Grief"],
    location: "Nairobi",
    sessionModes: ["Online", "In person"],
    languages: ["English", "Kiswahili"],
    bio: "Sample profile. Amina's (fictional) practice focuses on helping adults navigate change with compassion and practical tools.",
    image: images.pro1,
    isDemo: true,
  },
  {
    id: "pro-daniel",
    name: "Daniel Haile",
    role: "Psychologist",
    focusAreas: ["Depression", "Young adults", "Self-esteem"],
    location: "Online only",
    sessionModes: ["Online"],
    languages: ["English", "Amharic"],
    bio: "Sample profile. Daniel (fictional) works with young adults on confidence, mood and finding direction.",
    image: images.pro2,
    isDemo: true,
  },
  {
    id: "pro-priya",
    name: "Priya Shah",
    role: "Therapist",
    focusAreas: ["Relationships", "Couples", "Family"],
    location: "Mombasa",
    sessionModes: ["Online", "In person"],
    languages: ["English", "Gujarati"],
    bio: "Sample profile. Priya (fictional) supports couples and families in building healthier communication.",
    image: images.pro3,
    isDemo: true,
  },
  {
    id: "pro-joseph",
    name: "Joseph Mwangi",
    role: "Wellness practitioner",
    focusAreas: ["Mindfulness", "Stress", "Men's wellbeing"],
    location: "Nakuru",
    sessionModes: ["In person"],
    languages: ["English", "Kiswahili", "Kikuyu"],
    bio: "Sample profile. Joseph (fictional) leads mindfulness groups and one-to-one sessions on managing stress.",
    image: images.pro4,
    isDemo: true,
  },
];
