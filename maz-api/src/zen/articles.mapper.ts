import type { Article } from '@prisma/client';
import { publicImageUrl } from '../shop/shop.mapper';

export type ArticleRecord = Article;

export function mapArticle(article: ArticleRecord, apiPublicUrl: string) {
  if (!article.publishedAt) {
    throw new Error(`Published article "${article.slug}" has no publish date`);
  }

  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    topic: article.topic,
    kind: article.kind,
    readMinutes: article.readMinutes,
    author: article.author,
    publishedAt: article.publishedAt.toISOString(),
    image: {
      src: publicImageUrl(article.imagePath, apiPublicUrl),
      alt: article.imageAlt,
    },
    body: article.body,
  };
}
