import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';

@Entity()
export class AddOn {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column()
  name: string;

  @Column()
  descriptions: string;

  @Column()
  image: string;

  @OneToOne(() => PricingPlan, { cascade: true, eager: true })
  @JoinColumn()
  pricingPlan: PricingPlan;

  @Column({
    type: 'enum',
    enum: ['experience', 'other'],
    default: 'other',
  })
  type: 'experience' | 'other';
}
