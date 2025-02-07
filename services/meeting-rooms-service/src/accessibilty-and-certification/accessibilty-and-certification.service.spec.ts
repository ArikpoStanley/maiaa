import { Test, TestingModule } from '@nestjs/testing';
import { AccessibiltyAndCertificationService } from './accessibilty-and-certification.service';
import { AccessibiltyAndCertification } from './accessibilty-and-certification.model';
import { getRepositoryToken } from '@nestjs/typeorm';

describe('AccessibiltyAndCertificationService', () => {
  let service: AccessibiltyAndCertificationService;

  const mockRepo = {
    find: jest.fn().mockResolvedValue({}),
    save: jest.fn().mockResolvedValue({}),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: getRepositoryToken(AccessibiltyAndCertification),
          useValue: mockRepo,
        },
        AccessibiltyAndCertificationService,
      ],
    }).compile();

    service = module.get<AccessibiltyAndCertificationService>(
      AccessibiltyAndCertificationService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
