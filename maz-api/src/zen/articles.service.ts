import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { ArticlesQueryDto } from './dto/articles-query.dto';
import { mapArticle } from './articles.mapper';

@Injectable()
export class ArticlesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async getArticles(query: ArticlesQueryDto) {
    const articles = await this.prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        publishedAt: { not: null },
        ...(query.topic ? { topic: query.topic } : {}),
        ...(query.kind ? { kind: query.kind } : {}),
        ...(query.q
          ? {
              OR: [
                { title: { contains: query.q, mode: 'insensitive' } },
                { excerpt: { contains: query.q, mode: 'insensitive' } },
                { author: { contains: query.q, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { publishedAt: 'desc' },
    });
    const apiPublicUrl = this.config.getOrThrow<string>('API_PUBLIC_URL');
    return articles.map((article) => mapArticle(article, apiPublicUrl));
  }

  async getArticle(slug: string) {
    const article = await this.prisma.article.findFirst({
      where: {
        slug,
        status: 'PUBLISHED',
        publishedAt: { not: null },
      },
    });
    if (!article) {
      throw new NotFoundException({
        code: 'ARTICLE_NOT_FOUND',
        message: 'Article not found',
      });
    }

    return mapArticle(article, this.config.getOrThrow<string>('API_PUBLIC_URL'));
  }
}
