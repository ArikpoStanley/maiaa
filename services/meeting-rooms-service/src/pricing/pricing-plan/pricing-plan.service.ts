import { Inject, Injectable } from '@nestjs/common';
import { CreateMeetingRoomDTO } from 'src/meeting-rooms/http/dto/create-meeting-room.dto';
import { PricingPlan } from './pricing-plan.model';
import { PRICING_PLAN_REPOSITORY } from './pricing-plan.constants';
import { PricingPlanRepository } from './pricing-plan.repository.interface';
import { PricingPlanType, toPricingPlanType } from './pricing-plan-type.enum';
import { ReservationType } from '../reservation-type.enum';

@Injectable()
export class PricingPlanService {
  constructor(
    @Inject(PRICING_PLAN_REPOSITORY) private repository: PricingPlanRepository,
  ) {}

  async create(
    payload: CreateMeetingRoomDTO['pricing'],
  ): Promise<PricingPlan[]> {
    const pricingPlans: PricingPlan[] = [];

    const pricingPlanType: PricingPlanType = toPricingPlanType(
      payload.options.scheme,
    );

    if (payload.full) {
      const fullDayPricingPlan: PricingPlan = {
        type: pricingPlanType,
        reservationType: ReservationType.FULL_DAY,
        amount: payload.full.rate.amount,
        currency: payload.full.rate.currency,
        reservationConstraints: {
          minimumCharge: payload.full.minimumCharge.amount,
          length: payload.full.length, // TODO: do we need this for reservation
        },
      };

      const savedFullDayPricingPlan =
        await this.repository.create(fullDayPricingPlan);
      pricingPlans.push(savedFullDayPricingPlan);
    }

    if (payload.half) {
      const halfDayPricingPlan: PricingPlan = {
        type: pricingPlanType,
        reservationType: ReservationType.HALF_DAY,
        amount: payload.half.rate.amount,
        currency: payload.half.rate.currency,
        reservationConstraints: {
          minimumCharge: payload.half.minimumCharge.amount,
          length: payload.half.length,
        },
      };

      const savedHalfDayPricingPlan =
        await this.repository.create(halfDayPricingPlan);
      pricingPlans.push(savedHalfDayPricingPlan);
    }
    return pricingPlans;
  }
}
