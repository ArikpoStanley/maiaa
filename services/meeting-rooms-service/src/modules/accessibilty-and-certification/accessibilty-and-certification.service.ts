import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AccessibiltyAndCertification } from './accessibilty-and-certification.model';

export interface SaveAccessibiltyAndCertificationInput {
  name: string;
}

@Injectable()
export class AccessibiltyAndCertificationService {
  constructor(
    @InjectRepository(AccessibiltyAndCertification)
    private repository: Repository<AccessibiltyAndCertification>,
  ) {}

  add(
    newEntity: SaveAccessibiltyAndCertificationInput,
  ): Promise<AccessibiltyAndCertification> {
    return this.repository.save({ name: newEntity.name });
  }

  getAll(): Promise<AccessibiltyAndCertification[]> {
    return this.repository.find();
  }
}
