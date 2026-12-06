import { Prisma } from '@prisma/client';

export type ProductRecord = Prisma.ProductGetPayload<{
  include: { images: true; colours: true };
}>;

export type CategoryRecord = Prisma.ProductCategoryGetPayload<{
  include: {};
}>;

export function publicImageUrl(path: string, apiPublicUrl: string): string {
  const segments = path.replace(/\\/g, '/').split('/');
  if (
    segments.length === 0 ||
    segments.some((segment) => !segment || segment === '.' || segment === '..')
  ) {
    throw new Error('Stored image path is invalid');
  }

  const relativePath = segments.map(encodeURIComponent).join('/');
  return new URL(relativePath, `${apiPublicUrl.replace(/\/+$/, '')}/assets/images/`).toString();
}

function hasPrimaryImage<T>(images: T[]): images is [T, ...T[]] {
  return images.length > 0;
}

export function mapCategory(category: CategoryRecord, apiPublicUrl: string) {
  return {
    slug: category.slug,
    name: category.name,
    tagline: category.tagline,
    image: {
      src: publicImageUrl(category.imagePath, apiPublicUrl),
      alt: category.imageAlt,
    },
    tone: category.tone,
    ...(category.comingSoon ? { comingSoon: true } : {}),
  };
}

export function mapProduct(product: ProductRecord, apiPublicUrl: string) {
  if (product.status === 'ARCHIVED') {
    throw new Error(`Archived product "${product.slug}" cannot be public`);
  }

  const images = [...product.images]
    .sort((left, right) => left.position - right.position)
    .map((image) => ({
      src: publicImageUrl(image.imagePath, apiPublicUrl),
      alt: image.alt,
    }));

  if (!hasPrimaryImage(images)) {
    throw new Error(`Product "${product.slug}" has no public image`);
  }

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.categorySlug,
    shortDescription: product.shortDescription,
    description: product.description,
    details: product.details,
    price: {
      amount: product.priceAmount,
      currency: product.currency,
      isPlaceholder: product.priceIsPlaceholder,
    },
    images,
    sizes: product.sizes,
    colours: product.colours.map((colour) => ({
      name: colour.name,
      swatch: colour.swatch,
    })),
    status: product.status === 'COMING_SOON' ? 'coming-soon' : 'available',
    ...(product.featured ? { featured: true } : {}),
  };
}
