import { Injectable } from '@nestjs/common';
import { CancellationPolicy } from './cancellation-policy.model';
import { CancellationPolicyRepository } from './cancellation-policy.repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TypeORMCancellationPolicyRepository
  implements CancellationPolicyRepository
{
  constructor(
    @InjectRepository(CancellationPolicy)
    private repository: Repository<CancellationPolicy>,
  ) {}

  findOneByName(name: string): Promise<CancellationPolicy | null> {
    return this.repository.findOne({ where: { name } });
  }

  findAll(): Promise<CancellationPolicy[]> {
    return this.repository.find();
  }
  findOneById(id: string): Promise<CancellationPolicy | null> {
    return this.repository.findOneBy({ id });
  }
  create(policy: CancellationPolicy): Promise<CancellationPolicy> {
    return this.repository.save(policy);
  }
  update(policy: CancellationPolicy): Promise<CancellationPolicy> {
    return this.repository.save(policy);
  }
  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
