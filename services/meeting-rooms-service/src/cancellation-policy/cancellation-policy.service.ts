import { Inject, Injectable } from '@nestjs/common';
import { CANCELLATION_POLICY_REPOSITORY } from './cancellation-policy.constants';
import { CancellationPolicyRepository } from './cancellation-policy.repository.interface';
import { CancellationPolicy } from './cancellation-policy.model';

@Injectable()
export class CancellationPolicyService {
  constructor(
    @Inject(CANCELLATION_POLICY_REPOSITORY)
    private cancellationPolicyRepository: CancellationPolicyRepository,
  ) {}

  async findOneByName(name: string): Promise<CancellationPolicy | null> {
    return this.cancellationPolicyRepository.findOneByName(name);
  }
}
