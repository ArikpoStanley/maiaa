import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';
import { ConfigService } from '@nestjs/config';
import { seedDatabase } from './database/seed';
import { DataSource } from 'typeorm';
import { EXCHANGE_RATE_API } from './modules/exchange-rates-api/exchange-rates.api.constants';
import { raw, json } from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const dataSource = app.get(DataSource);
  const shouldSeedDatabase = configService.get('SEED_DATABASE') === 1;

  if (shouldSeedDatabase) {
    const exchangeRateApiService = app.get(EXCHANGE_RATE_API);
    await seedDatabase(dataSource, exchangeRateApiService, configService);
  }

  app.use(
    '/api/v1/stripe/webhook',
    raw({ type: '*/*' }), // Keeps raw body for signature verification
  );

  // JSON parser with a verify function to exclude the webhook route
  app.use(
    json({
      verify: (req: any, res, buf) => {
        if (req.path === '/api/v1/stripe/webhook') {
          req.rawBody = buf.toString(); // Store raw body for Stripe signature check
        }
      },
    }),
  );

  await app.listen(configService.get<number>('PORT') ?? 3001);
}

bootstrap().catch((err: Error) => {
  console.log(`Application failed to start with error: ${err.message}`);
});
