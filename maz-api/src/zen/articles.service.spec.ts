import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { ArticlesService } from './articles.service';

describe('ArticlesService', () => {
  const article = {
    id: 'a1',
    slug: 'five-minute-mindfulness',
    title: 'Five-minute mindfulness for busy mornings',
    excerpt: 'A few intentional breaths can change the shape of your day.',
    topic: 'Mindfulness',
    kind: 'Guide',
    readMinutes: 5,
    author: 'MAZ Editorial',
    publishedAt: new Date('2026-10-28T00:00:00.000Z'),
    imagePath: 'zen/learn-mindfulness.jpg',
    imageAlt: 'A woman meditating on a grassy hill at sunrise',
    body: ['A gentle introduction.', 'A short practice.'],
    status: 'PUBLISHED',
  };

  const prisma = { article: { findMany: jest.fn(), findFirst: jest.fn() } };
  const config = {
    getOrThrow: jest.fn().mockReturnValue('https://api.example.test'),
  };
  const service = new ArticlesService(
    prisma as unknown as PrismaService,
    config as unknown as ConfigService,
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('only queries published articles and maps the frontend response contract', async () => {
    prisma.article.findMany.mockResolvedValue([article]);

    await expect(
      service.getArticles({
        topic: 'Mindfulness',
        kind: 'Guide',
        q: 'busy',
      }),
    ).resolves.toEqual([
      {
        id: 'a1',
        slug: 'five-minute-mindfulness',
        title: 'Five-minute mindfulness for busy mornings',
        excerpt: 'A few intentional breaths can change the shape of your day.',
        topic: 'Mindfulness',
        kind: 'Guide',
        readMinutes: 5,
        author: 'MAZ Editorial',
        publishedAt: '2026-10-28T00:00:00.000Z',
        image: {
          src: 'https://api.example.test/assets/images/zen/learn-mindfulness.jpg',
          alt: 'A woman meditating on a grassy hill at sunrise',
        },
        body: ['A gentle introduction.', 'A short practice.'],
      },
    ]);
    expect(prisma.article.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          status: 'PUBLISHED',
          publishedAt: { not: null },
          topic: 'Mindfulness',
          kind: 'Guide',
          OR: expect.arrayContaining([{ title: { contains: 'busy', mode: 'insensitive' } }]),
        }),
        orderBy: { publishedAt: 'desc' },
      }),
    );
  });

  it('does not expose missing or unpublished article details', async () => {
    prisma.article.findFirst.mockResolvedValue(null);

    await expect(service.getArticle('not-published')).rejects.toMatchObject({
      response: expect.objectContaining({ code: 'ARTICLE_NOT_FOUND' }),
    });
    expect(prisma.article.findFirst).toHaveBeenCalledWith({
      where: {
        slug: 'not-published',
        status: 'PUBLISHED',
        publishedAt: { not: null },
      },
    });
  });
});
