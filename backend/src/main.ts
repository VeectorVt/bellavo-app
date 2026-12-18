import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const port = Number(config.get('PORT', '3000'));

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }

  const configuredOrigins = config
    .get('CORS_ORIGIN', '*')
    .split(',')
    .map((origin: string) => origin.trim());

  if (configuredOrigins.some((origin: string) => origin.length === 0)) {
    throw new Error('CORS_ORIGIN must contain one or more valid origins.');
  }

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: configuredOrigins.includes('*') ? '*' : configuredOrigins,
  });
  await app.listen(port);
}

void bootstrap();
