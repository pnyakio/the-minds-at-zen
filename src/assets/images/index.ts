/**
 * Image registry. Every image the app shows is imported here and referenced by key.
 * To replace a temporary visual with real photography, drop the new file in the same
 * folder and update the import below — no component changes needed.
 */
import hoodieOlive from "./shop/hoodie-olive.jpg";
import hoodieLifestyle from "./shop/hoodie-lifestyle.jpg";
import sweatshirtFlat from "./shop/sweatshirt-flat.jpg";
import sweatshirtLifestyle from "./shop/sweatshirt-lifestyle.jpg";
import teeHoney from "./shop/tee-honey.jpg";
import teeLifestyle from "./shop/tee-lifestyle.jpg";
import toteCanvas from "./shop/tote-canvas.jpg";
import affirmationCards from "./shop/affirmation-cards.jpg";

import communityCircle from "./zen/zen-community-circle.jpg";
import journaling from "./zen/journaling.jpg";
import learnMindfulness from "./zen/learn-mindfulness.jpg";
import learnMoney from "./zen/learn-money.jpg";
import learnRelationships from "./zen/learn-relationships.jpg";
import learnSelfAwareness from "./zen/learn-self-awareness.jpg";
import eventTalk from "./zen/event-talk.jpg";
import eventWorkshop from "./zen/event-workshop.jpg";
import eventRetreat from "./zen/event-retreat.jpg";
import eventNetworking from "./zen/event-networking.jpg";
import storyRoad from "./zen/story-road.jpg";
import storyRain from "./zen/story-rain.jpg";

import pro1 from "./people/pro-1.jpg";
import pro2 from "./people/pro-2.jpg";
import pro3 from "./people/pro-3.jpg";
import pro4 from "./people/pro-4.jpg";

export const images = {
  hoodieOlive: { src: hoodieOlive, alt: "Olive Grove hoodie folded on a lemon-cream backdrop, with a small golden circle embroidered on the chest" },
  hoodieLifestyle: { src: hoodieLifestyle, alt: "A young man in an olive hoodie laughing with friends at a garden café at golden hour" },
  sweatshirtFlat: { src: sweatshirtFlat, alt: "Warm Linen crewneck sweatshirt laid flat on a soft backdrop" },
  sweatshirtLifestyle: { src: sweatshirtLifestyle, alt: "A woman in a linen-coloured sweatshirt holding tea by a sunlit window" },
  teeHoney: { src: teeHoney, alt: "Golden Honey t-shirt laid flat on a terracotta backdrop" },
  teeLifestyle: { src: teeLifestyle, alt: "A person wearing a golden honey t-shirt outdoors in warm light" },
  toteCanvas: { src: toteCanvas, alt: "Natural canvas tote bag with espresso handles hanging on a wooden peg, an olive sprig inside" },
  affirmationCards: { src: affirmationCards, alt: "A fan of blank cream and honey affirmation cards on linen beside dried flowers" },

  communityCircle: { src: communityCircle, alt: "A small group sitting in a circle on cushions in a sunlit studio, listening to one another" },
  journaling: { src: journaling, alt: "Hands writing in an open journal beside a cup of tea and an olive branch" },
  learnMindfulness: { src: learnMindfulness, alt: "A woman meditating on a grassy hill at sunrise above misty valleys" },
  learnMoney: { src: learnMoney, alt: "A budgeting notebook, a coin jar with a sprouting plant, a calculator and coffee" },
  learnRelationships: { src: learnRelationships, alt: "Two friends sitting on steps in deep conversation, one comforting the other" },
  learnSelfAwareness: { src: learnSelfAwareness, alt: "A young man with locs sitting alone by a calm lake at dusk" },
  eventTalk: { src: eventTalk, alt: "A speaker on a small stage giving a mental-wellness talk to a seated audience" },
  eventWorkshop: { src: eventWorkshop, alt: "Young adults around a wooden table with sticky notes during a workshop" },
  eventRetreat: { src: eventRetreat, alt: "People stretching on a wooden deck overlooking misty tea hills at sunrise" },
  eventNetworking: { src: eventNetworking, alt: "Young professionals chatting on a rooftop terrace under string lights" },
  storyRoad: { src: storyRoad, alt: "A woman walking alone along a quiet road at dawn" },
  storyRain: { src: storyRain, alt: "Hands holding a warm mug beside a rain-streaked window" },

  pro1: { src: pro1, alt: "Portrait of a smiling woman in an olive blouse (demo profile)" },
  pro2: { src: pro2, alt: "Portrait of a man with glasses and a linen shirt (demo profile)" },
  pro3: { src: pro3, alt: "Portrait of a woman with long dark hair in a terracotta top (demo profile)" },
  pro4: { src: pro4, alt: "Portrait of an older man with grey hair in a knit sweater (demo profile)" },
} as const;

export type ImageKey = keyof typeof images;
