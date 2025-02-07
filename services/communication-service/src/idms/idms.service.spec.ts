import { Test, TestingModule } from '@nestjs/testing';
import { IdmsService } from './idms.service';

describe('IdmsService', () => {
  let service: IdmsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdmsService],
    }).compile();

    service = module.get<IdmsService>(IdmsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
