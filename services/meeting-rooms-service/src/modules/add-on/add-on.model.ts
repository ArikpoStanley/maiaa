import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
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

  @ManyToMany(() => PricingPlan, {
    cascade: true,
    eager: true,
  })
  @JoinTable({ name: 'add_on_pricing_plan' })
  pricingPlans: PricingPlan[];

  @Column({
    type: 'enum',
    enum: ['experience', 'other'],
    default: 'other',
  })
  type: 'experience' | 'other';
}
