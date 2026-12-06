import { IsIn, IsOptional } from 'class-validator';

export const productCategorySlugs = [
  'sweatshirts',
  'hoodies',
  't-shirts',
  'tote-bags',
  'affirmation-cards',
] as const;

export class ProductsQueryDto {
  @IsOptional()
  @IsIn(productCategorySlugs)
  category?: (typeof productCategorySlugs)[number];
}
