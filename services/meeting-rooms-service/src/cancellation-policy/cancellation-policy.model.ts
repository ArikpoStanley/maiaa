import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

interface CancellationPolicyDuration {
  amount: number;
  unit: 'hours' | 'days';
}

@Entity()
export class CancellationPolicy {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column()
  name: string;

  @Column('json')
  duration: CancellationPolicyDuration;
}
