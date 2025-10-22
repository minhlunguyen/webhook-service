import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import * as morgan from 'morgan';

const logger = new Logger('Webhook Service');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.enableCors({
    origin: '*',
    methods: 'POST',
    credentials: true,
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });

  app.use(morgan('combined'));

  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.APP_PORT || 3002);
  logger.log(`Application running on: ${await app.getUrl()}`);
}
bootstrap();
