import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { CancellationPolicyName } from './cancellation-policy.name.enum';

interface CancellationPolicyDuration {
  amount: number;
  unit: 'hours' | 'days';
}

@Entity()
export class CancellationPolicy {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column()
  name: CancellationPolicyName;

  @Column('json')
  duration: CancellationPolicyDuration;
}
