import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Request, Response } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Simple health check route at /health
  app.use('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'OK', service: 'communication-service' });
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
