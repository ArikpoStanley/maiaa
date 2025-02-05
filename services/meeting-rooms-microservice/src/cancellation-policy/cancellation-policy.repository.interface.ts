import { CancellationPolicy } from './cancellation-policy.model';

export interface CancellationPolicyRepository {
  findAll(): Promise<CancellationPolicy[]>;
  findOneById(id: string): Promise<CancellationPolicy | null>;
  findOneByName(name: string): Promise<CancellationPolicy | null>;
  create(policy: CancellationPolicy): Promise<CancellationPolicy>;
  update(policy: CancellationPolicy): Promise<CancellationPolicy>;
  delete(id: string): Promise<void>;
}
