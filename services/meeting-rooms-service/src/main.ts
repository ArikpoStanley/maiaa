import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { seedDatabase } from './database/seed';
import { DataSource } from 'typeorm';
import { EXCHANGE_RATE_API } from './exchange-rates-api/exchange-rates.api.constants';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const dataSource = app.get(DataSource);

  //TODO: this should not be here since we want to have full controll when we run database schema migration...
  console.log('Running TypeORM migrations...');
  await dataSource.runMigrations();
  console.log('Migrations completed.');

  const shouldSeedDatabase = configService.get('SEED_DATABASE') === '1';

  if (shouldSeedDatabase) {
    const exchangeRateApiService = app.get(EXCHANGE_RATE_API);
    console.log('Starting database seeding...');
    await seedDatabase(dataSource, exchangeRateApiService);
    console.log('Database seeding completed.');
  }

  await app.listen(configService.get<number>('PORT') ?? 3001);
}

bootstrap().catch((err: Error) => {
  console.log(`Application failed to start with error: ${err.message}`);
});
