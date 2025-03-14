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
  name: string; //todo: add enum it can be flexible, moderate, strict or 4th type

  @Column('json')
  duration: CancellationPolicyDuration;
}
