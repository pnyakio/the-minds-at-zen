import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { parseFrontendOrigins } from './frontend-origins';

const apiPublicUrlSchema = Joi.string()
  .uri({ scheme: ['http', 'https'] })
  .custom((value: string, helpers: Joi.CustomHelpers) => {
    try {
      return new URL(value).origin === value ? value : helpers.error('any.invalid');
    } catch {
      return helpers.error('any.invalid');
    }
  }, 'API public origin');

const validationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),
  PORT: Joi.number().port().default(3000),
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgres', 'postgresql'] })
    .required(),
  FRONTEND_ORIGINS: Joi.string()
    .required()
    .custom((value: string, helpers: Joi.CustomHelpers) => {
      try {
        parseFrontendOrigins(value);
        return value;
      } catch {
        return helpers.error('any.invalid');
      }
    }, 'explicit frontend origins'),
  API_PUBLIC_URL: Joi.when('NODE_ENV', {
    is: 'production',
    then: apiPublicUrlSchema.required(),
    otherwise: apiPublicUrlSchema.default('http://localhost:3000'),
  }),
}).unknown(true);

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema,
      validationOptions: {
        abortEarly: false,
        allowUnknown: true,
      },
    }),
  ],
})
export class AppConfigModule {}
