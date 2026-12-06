import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { ShopService } from './shop.service';

describe('ShopService', () => {
  const product = {
    id: 'p-affirmation-deck',
    slug: 'affirmation-deck',
    name: 'MAZ Affirmation Deck',
    categorySlug: 'affirmation-cards',
    shortDescription: 'A deck of gentle daily affirmations. Coming soon.',
    description: 'Not released yet.',
    details: ['Coming soon', 'Not yet available to purchase'],
    priceAmount: 0,
    currency: 'KES',
    priceIsPlaceholder: true,
    status: 'COMING_SOON',
    featured: false,
    sizes: [],
    sortOrder: 0,
    images: [
      {
        id: 'image-1',
        productId: 'p-affirmation-deck',
        imagePath: 'shop/affirmation-cards.jpg',
        alt: 'Blank affirmation cards on linen',
        position: 0,
      },
    ],
    colours: [],
  };

  const prisma = {
    productCategory: { findMany: jest.fn() },
    product: { findMany: jest.fn(), findFirst: jest.fn() },
  };
  const config = {
    getOrThrow: jest.fn().mockReturnValue('https://api.example.test'),
  };
  const service = new ShopService(
    prisma as unknown as PrismaService,
    config as unknown as ConfigService,
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('maps coming-soon products without making their placeholder price appear real', async () => {
    prisma.product.findMany.mockResolvedValue([product]);

    await expect(service.getProducts({ category: 'affirmation-cards' })).resolves.toEqual([
      expect.objectContaining({
        id: 'p-affirmation-deck',
        category: 'affirmation-cards',
        status: 'coming-soon',
        price: { amount: 0, currency: 'KES', isPlaceholder: true },
        images: [
          {
            src: 'https://api.example.test/assets/images/shop/affirmation-cards.jpg',
            alt: 'Blank affirmation cards on linen',
          },
        ],
      }),
    ]);
    expect(prisma.product.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          categorySlug: 'affirmation-cards',
          status: { not: 'ARCHIVED' },
        },
      }),
    );
  });

  it('maps category images to absolute URLs and preserves coming-soon status', async () => {
    prisma.productCategory.findMany.mockResolvedValue([
      {
        slug: 'affirmation-cards',
        name: 'Affirmation cards',
        tagline: 'A daily deck of gentle words. Not released yet.',
        imagePath: 'shop/affirmation-cards.jpg',
        imageAlt: 'Blank affirmation cards on linen',
        tone: 'lemon',
        comingSoon: true,
        sortOrder: 4,
      },
    ]);

    await expect(service.getCategories()).resolves.toEqual([
      expect.objectContaining({
        slug: 'affirmation-cards',
        comingSoon: true,
        image: {
          src: 'https://api.example.test/assets/images/shop/affirmation-cards.jpg',
          alt: 'Blank affirmation cards on linen',
        },
      }),
    ]);
  });

  it('returns a not-found error for an unknown product slug', async () => {
    prisma.product.findFirst.mockResolvedValue(null);

    await expect(service.getProduct('missing-product')).rejects.toMatchObject({
      response: expect.objectContaining({ code: 'PRODUCT_NOT_FOUND' }),
    });
    expect(prisma.product.findFirst).toHaveBeenCalledWith({
      where: { slug: 'missing-product', status: { not: 'ARCHIVED' } },
      include: { images: true, colours: true },
    });
  });
});
