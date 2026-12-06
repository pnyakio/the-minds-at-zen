import { Controller, Get, INestApplication, Req, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Request, type RequestHandler } from 'express';
import { static as serveStatic } from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import request from 'supertest';
import { resolve } from 'node:path';
import { HttpExceptionFilter } from '../src/common/http-exception.filter';
import { PrismaService } from '../src/prisma/prisma.service';

@Controller('_foundation-test')
class CookieProbeController {
  @Get('cookies')
  readCookies(@Req() req: Request): Record<string, string> {
    return req.cookies as Record<string, string>;
  }
}

describe('Stage 1 API (e2e)', () => {
  let app: INestApplication;
  const allowPublicImageEmbedding: RequestHandler = (_request, response, next) => {
    response.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    next();
  };
  const prismaMock = {
    productCategory: {
      findMany: jest.fn().mockResolvedValue([
        {
          slug: 'affirmation-cards',
          name: 'Affirmation cards',
          tagline: 'A daily deck of gentle words. Not released yet.',
          imagePath: 'shop/affirmation-cards.jpg',
          imageAlt: 'Blank cards on linen',
          tone: 'lemon',
          comingSoon: true,
          sortOrder: 4,
        },
      ]),
    },
    product: {
      findMany: jest.fn().mockResolvedValue([
        {
          id: 'p-affirmation-deck',
          slug: 'affirmation-deck',
          name: 'MAZ Affirmation Deck',
          categorySlug: 'affirmation-cards',
          shortDescription: 'Coming soon.',
          description: 'Not released yet.',
          details: ['Coming soon'],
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
              alt: 'Blank cards on linen',
              position: 0,
            },
          ],
          colours: [],
        },
      ]),
      findFirst: jest.fn().mockResolvedValue(null),
    },
    article: {
      findMany: jest.fn().mockResolvedValue([
        {
          id: 'a1',
          slug: 'published-article',
          title: 'A published article',
          excerpt: 'A short excerpt.',
          topic: 'Mindfulness',
          kind: 'Guide',
          readMinutes: 5,
          author: 'MAZ Editorial',
          publishedAt: new Date('2026-10-28T00:00:00.000Z'),
          imagePath: 'zen/learn-mindfulness.jpg',
          imageAlt: 'A mindful morning',
          body: ['First paragraph.'],
          status: 'PUBLISHED',
        },
      ]),
      findFirst: jest.fn().mockResolvedValue(null),
    },
  };

  beforeAll(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL =
      'postgresql://maz:maz-local-placeholder@localhost:5432/maz?schema=public';
    process.env.FRONTEND_ORIGINS = 'http://localhost:5173';

    const { AppModule } = await import('../src/app.module');
    const moduleBuilder = Test.createTestingModule({
      imports: [AppModule],
      controllers: [CookieProbeController],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock);

    const moduleRef = await moduleBuilder.compile();
    app = moduleRef.createNestApplication();
    app.use(cookieParser());
    app.use(helmet());
    app.use(
      '/assets/images',
      allowPublicImageEmbedding,
      serveStatic(resolve(process.cwd(), '..', 'src', 'assets', 'images')),
    );
    app.setGlobalPrefix('v1');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('GET /v1/health returns the documented payload', async () => {
    const response = await request(app.getHttpServer())
      .get('/v1/health')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toEqual({
      status: 'ok',
      timestamp: expect.any(String),
    });
  });

  it('GET /v1/health rejects an unversioned path', async () => {
    await request(app.getHttpServer()).get('/health').expect(404);
  });

  it('parses cookies without establishing an auth policy', async () => {
    const response = await request(app.getHttpServer())
      .get('/v1/_foundation-test/cookies')
      .set('Cookie', 'stage0=ready')
      .expect(200);

    expect(response.body).toEqual({ stage0: 'ready' });
  });

  it('serves Shop responses with absolute images and protected release metadata', async () => {
    const categories = await request(app.getHttpServer()).get('/v1/shop/categories').expect(200);
    expect(categories.body).toEqual([
      expect.objectContaining({
        slug: 'affirmation-cards',
        comingSoon: true,
        image: {
          src: 'http://localhost:3000/assets/images/shop/affirmation-cards.jpg',
          alt: 'Blank cards on linen',
        },
      }),
    ]);

    const products = await request(app.getHttpServer())
      .get('/v1/shop/products?category=affirmation-cards')
      .expect(200);
    expect(products.body[0]).toEqual(
      expect.objectContaining({
        slug: 'affirmation-deck',
        status: 'coming-soon',
        price: { amount: 0, currency: 'KES', isPlaceholder: true },
      }),
    );
    expect(prismaMock.product.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          categorySlug: 'affirmation-cards',
          status: { not: 'ARCHIVED' },
        },
      }),
    );

    await request(app.getHttpServer()).get('/v1/shop/products?category=unknown').expect(400);
    await request(app.getHttpServer())
      .get('/assets/images/shop/affirmation-cards.jpg')
      .expect(200)
      .expect('Content-Type', /image\/jpeg/)
      .expect('Cross-Origin-Resource-Policy', 'cross-origin');
  });

  it('serves published articles and hides unpublished article details', async () => {
    const response = await request(app.getHttpServer())
      .get('/v1/zen/articles?topic=Mindfulness&kind=Guide')
      .expect(200);

    expect(response.body[0]).toEqual(
      expect.objectContaining({
        slug: 'published-article',
        image: {
          src: 'http://localhost:3000/assets/images/zen/learn-mindfulness.jpg',
          alt: 'A mindful morning',
        },
      }),
    );
    expect(prismaMock.article.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          status: 'PUBLISHED',
          topic: 'Mindfulness',
          kind: 'Guide',
        }),
      }),
    );
    await request(app.getHttpServer()).get('/v1/zen/articles/not-published').expect(404);
  });

  it('applies the global default rate limit', async () => {
    for (let index = 0; index < 99; index += 1) {
      await request(app.getHttpServer()).get('/v1/health').expect(200);
    }

    await request(app.getHttpServer()).get('/v1/health').expect(429);
  });
});
