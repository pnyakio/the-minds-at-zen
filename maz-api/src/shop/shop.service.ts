import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { ProductsQueryDto } from './dto/products-query.dto';
import { mapCategory, mapProduct } from './shop.mapper';

const productRelations = { images: true, colours: true } as const;

@Injectable()
export class ShopService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async getCategories() {
    const categories = await this.prisma.productCategory.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    const apiPublicUrl = this.config.getOrThrow<string>('API_PUBLIC_URL');
    return categories.map((category) => mapCategory(category, apiPublicUrl));
  }

  async getProducts(query: ProductsQueryDto) {
    const products = await this.prisma.product.findMany({
      where: {
        status: { not: 'ARCHIVED' },
        ...(query.category ? { categorySlug: query.category } : {}),
      },
      orderBy: { sortOrder: 'asc' },
      include: productRelations,
    });
    const apiPublicUrl = this.config.getOrThrow<string>('API_PUBLIC_URL');
    return products.map((product) => mapProduct(product, apiPublicUrl));
  }

  async getProduct(slug: string) {
    const product = await this.prisma.product.findFirst({
      where: { slug, status: { not: 'ARCHIVED' } },
      include: productRelations,
    });
    if (!product) {
      throw new NotFoundException({
        code: 'PRODUCT_NOT_FOUND',
        message: 'Product not found',
      });
    }

    return mapProduct(product, this.config.getOrThrow<string>('API_PUBLIC_URL'));
  }
}
