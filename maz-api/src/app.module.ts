import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { LoggerModule } from 'nestjs-pino';
import { randomUUID } from 'node:crypto';
import { AppConfigModule } from './config/config.module';
import { HealthController } from './health/health.controller';
import { PrismaModule } from './prisma/prisma.module';
import { ShopController } from './shop/shop.controller';
import { ShopService } from './shop/shop.service';
import { ArticlesController } from './zen/articles.controller';
import { ArticlesService } from './zen/articles.service';

@Module({
  imports: [
    AppConfigModule,
    PrismaModule,
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),
    LoggerModule.forRoot({
      pinoHttp: {
        level:
          process.env.NODE_ENV === 'production'
            ? 'info'
            : process.env.NODE_ENV === 'test'
              ? 'silent'
              : 'debug',
        genReqId: (request, response) => {
          const suppliedId = request.headers['x-request-id'];
          const requestId =
            typeof suppliedId === 'string' && /^[A-Za-z0-9._-]{1,128}$/.test(suppliedId)
              ? suppliedId
              : randomUUID();

          response.setHeader('x-request-id', requestId);
          return requestId;
        },
        redact: {
          paths: ['req.headers.authorization', 'req.headers.cookie', 'req.headers.x-csrf-token'],
          censor: '[REDACTED]',
        },
        serializers: {
          req(request) {
            return {
              id: request.id,
              method: request.method,
              url: request.url,
            };
          },
        },
      },
    }),
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }, ShopService, ArticlesService],
  controllers: [HealthController, ShopController, ArticlesController],
})
export class AppModule {}
