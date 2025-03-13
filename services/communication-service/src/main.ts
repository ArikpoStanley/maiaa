import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Request, Response } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Temporary health check
  app.use('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'OK', service: 'communication-service' });
  });


  const port = process.env.PORT || 4002;
  await app.listen(port);
  console.log(`Communication Service running on port ${port}`);
}
bootstrap();
