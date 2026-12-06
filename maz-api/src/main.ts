import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { static as serveStatic, type RequestHandler } from 'express';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';
import { resolve } from 'node:path';
import { parseFrontendOrigins } from './config/frontend-origins';
import { HttpExceptionFilter } from './common/http-exception.filter';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));

  const config = app.get(ConfigService);
  const environment = config.get<string>('NODE_ENV', 'development');
  const port = config.get<number>('PORT', 3000);
  const origins = parseFrontendOrigins(config.getOrThrow<string>('FRONTEND_ORIGINS'));
  const publicAssetDirectory = config.get<string>(
    'PUBLIC_ASSET_DIRECTORY',
    resolve(process.cwd(), '..', 'src', 'assets', 'images'),
  );
  const allowPublicImageEmbedding: RequestHandler = (_request, response, next) => {
    response.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    next();
  };

  app.use(cookieParser());
  app.use(helmet());
  app.use('/assets/images', allowPublicImageEmbedding, serveStatic(publicAssetDirectory));
  app.enableCors({
    origin: origins,
    credentials: true,
  });
  app.setGlobalPrefix('v1');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  if (environment !== 'production') {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('Minds at Zen API')
      .setDescription('Public Shop and Zen article APIs')
      .setVersion('0.1.0')
      .build();
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('docs', app, document, {
      jsonDocumentUrl: 'docs-json',
    });
  }

  await app.listen(port);
  app.get(Logger).log(`MAZ API listening on port ${port}`, 'Bootstrap');
}

void bootstrap();
