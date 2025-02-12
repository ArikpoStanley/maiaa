import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { seedDatabase } from './database/seed';
import { DataSource } from 'typeorm';
import { EXCHANGE_RATE_API } from './exchange-rates-api/exchange-rates.api.constants';

import { Request, Response } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  //Temporary health check just for testing
  app.use('/test', (req: Request, res: Response) => {
    res.status(200).json({ status: 'OK', service: 'communication-service' });
  });

  const shouldSeedDatabase = app.get(ConfigService).get('SEED_DATABASE') === 1;
  const exchangeRateApiService = app.get(EXCHANGE_RATE_API);
  if (shouldSeedDatabase) {
    const dataSource = app.get(DataSource);
    await seedDatabase(dataSource, exchangeRateApiService);
  }

  await app.listen(app.get(ConfigService).get('PORT') ?? 3000);
}
bootstrap().catch((err: Error) => {
  console.log(`application failed to start with error ${err.message}`);
});
