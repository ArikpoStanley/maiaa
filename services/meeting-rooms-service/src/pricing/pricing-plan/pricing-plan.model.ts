import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { PricingPlanType } from './pricing-plan-type.enum';
import { ReservationType } from '../reservation-type.enum';

export interface ReservationConstraints {
  minimumCharge: number;
  length?: number; // this is used if ReservationType.FULL_DAY or ReservationType.HALF_DAY
}

@Entity()
export class PricingPlan {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({
    type: 'enum',
    enum: PricingPlanType,
  })
  type: PricingPlanType;

  @Column({
    type: 'enum',
    enum: ReservationType,
  })
  reservationType: ReservationType;

  @Column('real')
  amount: number;

  @Column('real')
  estimatedAmount: number;

  @Column()
  currency: string;

  @Column('json')
  reservationConstraints: ReservationConstraints;
}
