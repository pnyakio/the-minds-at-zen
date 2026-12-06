import { PrismaClient, ProductStatus, Tone } from '@prisma/client';

const prisma = new PrismaClient();

const categories = [
  {
    slug: 'hoodies',
    name: 'Hoodies',
    tagline: 'Heavyweight comfort for slow mornings and long talks.',
    imagePath: 'shop/hoodie-olive.jpg',
    imageAlt:
      'Olive Grove hoodie folded on a lemon-cream backdrop, with a small golden circle embroidered on the chest',
    tone: 'olive',
    sortOrder: 0,
  },
  {
    slug: 'sweatshirts',
    name: 'Sweatshirts',
    tagline: 'Soft crewnecks in grounded, earthy tones.',
    imagePath: 'shop/sweatshirt-flat.jpg',
    imageAlt: 'Warm Linen crewneck sweatshirt laid flat on a soft backdrop',
    tone: 'linen',
    sortOrder: 1,
  },
  {
    slug: 't-shirts',
    name: 'T-shirts',
    tagline: 'Everyday cotton tees that wear their meaning quietly.',
    imagePath: 'shop/tee-honey.jpg',
    imageAlt: 'Golden Honey t-shirt laid flat on a terracotta backdrop',
    tone: 'honey',
    sortOrder: 2,
  },
  {
    slug: 'tote-bags',
    name: 'Tote bags',
    tagline: 'Carry what matters. Leave the rest.',
    imagePath: 'shop/tote-canvas.jpg',
    imageAlt:
      'Natural canvas tote bag with espresso handles hanging on a wooden peg, an olive sprig inside',
    tone: 'clay',
    sortOrder: 3,
  },
  {
    slug: 'affirmation-cards',
    name: 'Affirmation cards',
    tagline: 'A daily deck of gentle words. Not released yet.',
    imagePath: 'shop/affirmation-cards.jpg',
    imageAlt: 'A fan of blank cream and honey affirmation cards on linen beside dried flowers',
    tone: 'lemon',
    comingSoon: true,
    sortOrder: 4,
  },
] as const;

const apparelSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

type SeedProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  details: string[];
  priceAmount: number;
  priceIsPlaceholder: boolean;
  status: ProductStatus;
  featured?: boolean;
  sizes: string[];
  sortOrder: number;
  images: { imagePath: string; alt: string; position: number }[];
  colours: { name: string; swatch: Tone }[];
};

const products: SeedProduct[] = [
  {
    slug: 'grove-hoodie',
    name: 'The Grove Hoodie',
    categorySlug: 'hoodies',
    shortDescription: 'Brushed-fleece hoodie with an embroidered MAZ sun.',
    description:
      'Named after the olive groves that inspired our palette, the Grove Hoodie is made for the in-between moments — journaling on the balcony, a walk after a hard day, a long conversation with a friend.',
    details: [
      'Heavyweight brushed fleece',
      'Embroidered MAZ sun on chest',
      'Relaxed, unisex fit',
      'Double-lined hood with flat drawcords',
    ],
    priceAmount: 4500,
    priceIsPlaceholder: true,
    status: ProductStatus.AVAILABLE,
    featured: true,
    sizes: apparelSizes,
    sortOrder: 0,
    images: [
      {
        imagePath: 'shop/hoodie-olive.jpg',
        alt: 'Olive Grove hoodie on a lemon-cream backdrop',
        position: 0,
      },
      {
        imagePath: 'shop/hoodie-lifestyle.jpg',
        alt: 'A person wearing an olive hoodie with friends at golden hour',
        position: 1,
      },
    ],
    colours: [
      { name: 'Olive Grove', swatch: 'olive' },
      { name: 'Espresso Earth', swatch: 'espresso' },
    ],
  },
  {
    slug: 'dusk-hoodie',
    name: 'The Dusk Hoodie',
    categorySlug: 'hoodies',
    shortDescription: 'A deep espresso hoodie for evening reflection.',
    description:
      'The colour of strong coffee and late conversations. Same heavyweight fleece as the Grove, with a quieter tone.',
    details: [
      'Heavyweight brushed fleece',
      'Tonal embroidered sun',
      'Kangaroo pocket',
      'Ribbed cuffs and hem',
    ],
    priceAmount: 4500,
    priceIsPlaceholder: true,
    status: ProductStatus.AVAILABLE,
    sizes: apparelSizes,
    sortOrder: 1,
    images: [
      {
        imagePath: 'shop/hoodie-lifestyle.jpg',
        alt: 'A person wearing a dark hoodie in a warm outdoor setting',
        position: 0,
      },
      {
        imagePath: 'shop/hoodie-olive.jpg',
        alt: 'Olive Grove hoodie on a lemon-cream backdrop',
        position: 1,
      },
    ],
    colours: [{ name: 'Espresso Earth', swatch: 'espresso' }],
  },
  {
    slug: 'linen-crewneck',
    name: 'Warm Linen Crewneck',
    categorySlug: 'sweatshirts',
    shortDescription: 'A soft crewneck in our signature linen tone.',
    description:
      'Light enough for Nairobi mornings, warm enough for evenings in. A calm neutral that pairs with everything — and a small honey sun to remind you to pause.',
    details: [
      'Midweight cotton-blend fleece',
      'Embroidered honey sun',
      'Dropped shoulders',
      'Ribbed collar, cuffs and hem',
    ],
    priceAmount: 3800,
    priceIsPlaceholder: true,
    status: ProductStatus.AVAILABLE,
    featured: true,
    sizes: apparelSizes,
    sortOrder: 2,
    images: [
      {
        imagePath: 'shop/sweatshirt-flat.jpg',
        alt: 'Warm Linen crewneck sweatshirt laid flat',
        position: 0,
      },
      {
        imagePath: 'shop/sweatshirt-lifestyle.jpg',
        alt: 'A person in a linen-coloured sweatshirt holding tea by a window',
        position: 1,
      },
    ],
    colours: [
      { name: 'Warm Linen', swatch: 'linen' },
      { name: 'Lemon Cream', swatch: 'lemon' },
    ],
  },
  {
    slug: 'reflect-crewneck',
    name: 'Reflect Crewneck',
    categorySlug: 'sweatshirts',
    shortDescription: 'Our journaling-day sweatshirt, with ‘reflect’ stitched at the cuff.',
    description:
      'A small word on the cuff you only notice when you look down — a nudge to check in with yourself.',
    details: ['Midweight fleece', 'Stitched cuff detail', 'Unisex relaxed fit'],
    priceAmount: 3800,
    priceIsPlaceholder: true,
    status: ProductStatus.AVAILABLE,
    sizes: apparelSizes,
    sortOrder: 3,
    images: [
      {
        imagePath: 'shop/sweatshirt-lifestyle.jpg',
        alt: 'A person in a linen-coloured sweatshirt holding tea by a window',
        position: 0,
      },
      {
        imagePath: 'shop/sweatshirt-flat.jpg',
        alt: 'Warm Linen crewneck sweatshirt laid flat',
        position: 1,
      },
    ],
    colours: [{ name: 'Warm Linen', swatch: 'linen' }],
  },
  {
    slug: 'honey-tee',
    name: 'Golden Honey Tee',
    categorySlug: 't-shirts',
    shortDescription: 'Heavy cotton tee in a warm, sunlit honey.',
    description:
      'A tee that feels like late afternoon light. Garment-dyed for a soft, lived-in hand from the first wear.',
    details: [
      '100% heavyweight cotton',
      'Garment-dyed',
      'Tonal sun embroidery',
      'Boxy, modern fit',
    ],
    priceAmount: 2200,
    priceIsPlaceholder: true,
    status: ProductStatus.AVAILABLE,
    featured: true,
    sizes: apparelSizes,
    sortOrder: 4,
    images: [
      {
        imagePath: 'shop/tee-honey.jpg',
        alt: 'Golden Honey t-shirt laid flat',
        position: 0,
      },
      {
        imagePath: 'shop/tee-lifestyle.jpg',
        alt: 'A person wearing a golden honey t-shirt outdoors',
        position: 1,
      },
    ],
    colours: [
      { name: 'Golden Honey', swatch: 'honey' },
      { name: 'Olive Grove', swatch: 'olive' },
      { name: 'Lemon Cream', swatch: 'lemon' },
    ],
  },
  {
    slug: 'growth-tee',
    name: 'Grow Slowly Tee',
    categorySlug: 't-shirts',
    shortDescription: 'A reminder that growth is allowed to take time.',
    description:
      'Everyday cotton with a small back-neck print: ‘grow slowly’. For people learning to be patient with themselves.',
    details: ['100% cotton', 'Back-neck print', 'Regular fit'],
    priceAmount: 2200,
    priceIsPlaceholder: true,
    status: ProductStatus.AVAILABLE,
    sizes: apparelSizes,
    sortOrder: 5,
    images: [
      {
        imagePath: 'shop/tee-lifestyle.jpg',
        alt: 'A person wearing a golden honey t-shirt outdoors',
        position: 0,
      },
      {
        imagePath: 'shop/tee-honey.jpg',
        alt: 'Golden Honey t-shirt laid flat',
        position: 1,
      },
    ],
    colours: [{ name: 'Golden Honey', swatch: 'honey' }],
  },
  {
    slug: 'everyday-tote',
    name: 'The Everyday Tote',
    categorySlug: 'tote-bags',
    shortDescription: 'Natural canvas with espresso handles.',
    description:
      'Sturdy enough for the market, your journal and a book you keep meaning to finish. Carry what matters.',
    details: [
      'Heavy natural canvas',
      'Espresso webbing handles',
      'Inner slip pocket',
      'Fits a 15″ laptop',
    ],
    priceAmount: 1800,
    priceIsPlaceholder: true,
    status: ProductStatus.AVAILABLE,
    featured: true,
    sizes: ['One size'],
    sortOrder: 6,
    images: [
      {
        imagePath: 'shop/tote-canvas.jpg',
        alt: 'Natural canvas tote bag with espresso handles',
        position: 0,
      },
      {
        imagePath: 'shop/tee-lifestyle.jpg',
        alt: 'A person wearing a golden honey t-shirt outdoors',
        position: 1,
      },
    ],
    colours: [{ name: 'Natural', swatch: 'linen' }],
  },
  {
    slug: 'affirmation-deck',
    name: 'MAZ Affirmation Deck',
    categorySlug: 'affirmation-cards',
    shortDescription: 'A deck of gentle daily affirmations. Coming soon.',
    description:
      "We're still writing and testing these cards with our community. When they're ready, each one will offer a short affirmation and a reflection prompt.",
    details: ['Coming soon', 'Not yet available to purchase'],
    priceAmount: 0,
    priceIsPlaceholder: true,
    status: ProductStatus.COMING_SOON,
    sizes: [],
    sortOrder: 7,
    images: [
      {
        imagePath: 'shop/affirmation-cards.jpg',
        alt: 'A fan of blank cream and honey affirmation cards on linen',
        position: 0,
      },
    ],
    colours: [],
  },
];

const articleBodies = [
  'Start small. Pick one moment in your day — making tea, the walk to the matatu stage, the minute before you open your laptop — and use it as a gentle anchor. Notice what you feel without trying to fix it.',
  'Over a few weeks, these small check-ins add up. You begin to recognise patterns: what drains you, what restores you, and what you need to ask for.',
  'If something feels heavier than you can carry alone, that is not a failure. Reaching out to someone you trust, or to a professional, is part of looking after yourself.',
];

const articles = [
  {
    slug: 'five-minute-mindfulness',
    title: 'Five-minute mindfulness for busy mornings',
    excerpt:
      "You don't need an hour on a cushion. A few intentional breaths can change the shape of your day.",
    topic: 'Mindfulness',
    kind: 'Guide',
    readMinutes: 5,
    author: 'MAZ Editorial',
    publishedAt: '2026-10-28',
    imagePath: 'zen/learn-mindfulness.jpg',
    imageAlt: 'A woman meditating on a grassy hill at sunrise above misty valleys',
    lead: 'Mindfulness is simply paying attention, on purpose, to what is happening right now.',
  },
  {
    slug: 'budgeting-without-guilt',
    title: 'Budgeting without guilt: a gentle money reset',
    excerpt:
      "Money stress is real. Here's a calm, judgement-free way to understand where your money goes.",
    topic: 'Financial literacy',
    kind: 'Guide',
    readMinutes: 8,
    author: 'MAZ Editorial',
    publishedAt: '2026-10-20',
    imagePath: 'zen/learn-money.jpg',
    imageAlt: 'A budgeting notebook, a coin jar with a sprouting plant, a calculator and coffee',
    lead: 'A budget is not a punishment. It is a plan that helps your money reflect what you value.',
  },
  {
    slug: 'hard-conversations-with-people-you-love',
    title: 'Having hard conversations with people you love',
    excerpt:
      "How to say the difficult thing with honesty and care — and how to listen when it's your turn.",
    topic: 'Relationships',
    kind: 'Article',
    readMinutes: 7,
    author: 'MAZ Editorial',
    publishedAt: '2026-10-14',
    imagePath: 'zen/learn-relationships.jpg',
    imageAlt: 'Two friends sitting on steps in deep conversation, one comforting the other',
    lead: 'Most hard conversations are hard because we care about the person on the other side.',
  },
  {
    slug: 'noticing-your-patterns',
    title: 'Noticing your patterns: the first step of self-awareness',
    excerpt: "Self-awareness isn't about judging yourself. It's about getting curious.",
    topic: 'Self-awareness',
    kind: 'Article',
    readMinutes: 6,
    author: 'MAZ Editorial',
    publishedAt: '2026-10-05',
    imagePath: 'zen/learn-self-awareness.jpg',
    imageAlt: 'A young man with locs sitting alone by a calm lake at dusk',
    lead: 'We all run on patterns. Noticing them is how we start choosing them.',
  },
  {
    slug: 'naming-your-feelings',
    title: 'Naming your feelings (and why it helps)',
    excerpt:
      'Putting words to emotions can make them feel more manageable. A simple practice to try.',
    topic: 'Emotional wellbeing',
    kind: 'Resource',
    readMinutes: 4,
    author: 'MAZ Editorial',
    publishedAt: '2026-09-29',
    imagePath: 'zen/story-rain.jpg',
    imageAlt: 'Hands holding a warm mug beside a rain-streaked window',
    lead: 'When we can name what we feel, we create a little space between the feeling and our reaction.',
  },
  {
    slug: 'small-rituals-everyday-wellbeing',
    title: 'Small rituals for everyday wellbeing',
    excerpt:
      'Tea, a short walk, a written line. Little rituals that make ordinary days feel steadier.',
    topic: 'Everyday wellbeing',
    kind: 'Article',
    readMinutes: 5,
    author: 'MAZ Editorial',
    publishedAt: '2026-09-18',
    imagePath: 'zen/journaling.jpg',
    imageAlt: 'Hands writing in an open journal beside a cup of tea and an olive branch',
    lead: 'Rituals are small, repeated acts that tell your mind: you are safe, you are here.',
  },
  {
    slug: 'what-mental-wellness-really-means',
    title: 'What ‘mental wellness’ really means',
    excerpt: "It isn't the absence of hard days. It's having ways to move through them.",
    topic: 'Mental wellness',
    kind: 'Article',
    readMinutes: 6,
    author: 'MAZ Editorial',
    publishedAt: '2026-09-10',
    imagePath: 'zen/zen-community-circle.jpg',
    imageAlt:
      'A small group sitting in a circle on cushions in a sunlit studio, listening to one another',
    lead: 'Mental wellness is something we all have, in the same way we all have physical health.',
  },
  {
    slug: 'life-skills-nobody-taught-us',
    title: 'The life skills nobody taught us',
    excerpt: 'From setting boundaries to reading a payslip — a practical starter list.',
    topic: 'Life skills',
    kind: 'Guide',
    readMinutes: 9,
    author: 'MAZ Editorial',
    publishedAt: '2026-08-30',
    imagePath: 'zen/event-workshop.jpg',
    imageAlt: 'Young adults around a wooden table with sticky notes during a workshop',
    lead: 'Some of the most useful things we learn are the ones no classroom covered.',
  },
] as const;

async function seed(): Promise<void> {
  for (const category of categories) {
    await prisma.productCategory.upsert({
      where: { slug: category.slug },
      create: category,
      update: category,
    });
  }

  for (const product of products) {
    const { categorySlug, images, colours, ...data } = product;
    await prisma.product.upsert({
      where: { slug: product.slug },
      create: {
        ...data,
        category: { connect: { slug: categorySlug } },
        images: { create: [...images] },
        colours: { create: [...colours] },
      },
      update: {
        ...data,
        category: { connect: { slug: categorySlug } },
        images: { deleteMany: {}, create: [...images] },
        colours: { deleteMany: {}, create: [...colours] },
      },
    });
  }

  for (const article of articles) {
    const { lead, publishedAt, ...data } = article;
    const articleData = {
      ...data,
      publishedAt: new Date(`${publishedAt}T00:00:00.000Z`),
      body: [lead, ...articleBodies],
      status: 'PUBLISHED' as const,
    };
    await prisma.article.upsert({
      where: { slug: article.slug },
      create: articleData,
      update: articleData,
    });
  }
}

seed()
  .catch((error: unknown) => {
    console.error('MAZ content seed failed', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
