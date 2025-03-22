import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../../src/modules/app.module';
import { App } from 'supertest/types';

const createAppTestingModule = async () => {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  app = moduleFixture.createNestApplication();
  await app.init();

  return app;
};

let app: INestApplication<App>;

beforeAll(async () => {
  app = await createAppTestingModule();
});

afterAll(async () => {
  await app.close();
});

export { app };
