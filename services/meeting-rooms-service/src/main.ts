import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { seedDatabase } from './database/seed';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const shouldSeedDatabase = app.get(ConfigService).get('SEED_DATABASE') === 1;
  if (shouldSeedDatabase) {
    const dataSource = app.get(DataSource);
    await seedDatabase(dataSource);
  }

  await app.listen(app.get(ConfigService).get('PORT') ?? 3000);
}
bootstrap().catch((err: Error) => {
  console.log(`application failed to start with error ${err.message}`);
});
