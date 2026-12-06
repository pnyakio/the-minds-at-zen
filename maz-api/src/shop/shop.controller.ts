import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ProductsQueryDto, productCategorySlugs } from './dto/products-query.dto';
import { ShopService } from './shop.service';

@ApiTags('shop')
@Controller('shop')
export class ShopController {
  constructor(private readonly shop: ShopService) {}

  @Get('categories')
  @ApiOperation({ summary: 'List public product categories' })
  @ApiOkResponse({ description: 'Product categories in display order' })
  getCategories() {
    return this.shop.getCategories();
  }

  @Get('products')
  @ApiOperation({ summary: 'List public products' })
  @ApiQuery({ name: 'category', required: false, enum: productCategorySlugs })
  @ApiOkResponse({ description: 'Products in display order' })
  getProducts(@Query() query: ProductsQueryDto) {
    return this.shop.getProducts(query);
  }

  @Get('products/:slug')
  @ApiOperation({ summary: 'Get a public product by slug' })
  @ApiOkResponse({ description: 'Product detail' })
  @ApiNotFoundResponse({ description: 'Product does not exist' })
  getProduct(@Param('slug') slug: string) {
    return this.shop.getProduct(slug);
  }
}
