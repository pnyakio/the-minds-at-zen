import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ArticlesQueryDto, articleKinds, articleTopics } from './dto/articles-query.dto';
import { ArticlesService } from './articles.service';

@ApiTags('zen articles')
@Controller('zen/articles')
export class ArticlesController {
  constructor(private readonly articles: ArticlesService) {}

  @Get()
  @ApiOperation({ summary: 'List published Zen Space articles' })
  @ApiQuery({ name: 'topic', required: false, enum: articleTopics })
  @ApiQuery({ name: 'kind', required: false, enum: articleKinds })
  @ApiQuery({ name: 'q', required: false })
  @ApiOkResponse({ description: 'Published articles, newest first' })
  getArticles(@Query() query: ArticlesQueryDto) {
    return this.articles.getArticles(query);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get a published article by slug' })
  @ApiOkResponse({ description: 'Article detail' })
  @ApiNotFoundResponse({ description: 'Article does not exist' })
  getArticle(@Param('slug') slug: string) {
    return this.articles.getArticle(slug);
  }
}
