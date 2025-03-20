import { Inject, Injectable } from '@nestjs/common';
import { CreateMeetingRoomDTO } from 'src/meeting-rooms/http/dto/create-meeting-room.dto';
import { PricingPlan } from './pricing-plan.model';
import { PRICING_PLAN_REPOSITORY } from './pricing-plan.constants';
import { PricingPlanRepository } from './pricing-plan.repository.interface';
import { PricingPlanType, toPricingPlanType } from './pricing-plan-type.enum';
import { ReservationType } from '../reservation-type.enum';
import { EXCHANGE_RATE_API } from '../../exchange-rates-api/exchange-rates.api.constants';
import { ExchangeRateApiInterface } from '../../exchange-rates-api/exchange-rates.api.interface';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class PricingPlanService {
  constructor(
    @Inject(PRICING_PLAN_REPOSITORY) private repository: PricingPlanRepository,
    @Inject(EXCHANGE_RATE_API)
    private exchangeRateApi: ExchangeRateApiInterface,
  ) {}

  async createForMeetingRoom(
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
        estimatedAmount: await this.exchangeRateApi.convert(
          payload.full.rate.currency,
          'EUR',
          payload.full.rate.amount,
        ),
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
        estimatedAmount: await this.exchangeRateApi.convert(
          payload.half.rate.currency,
          'EUR',
          payload.half.rate.amount,
        ), // we will store estimated amount in EUR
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

  // note this may updates whole pricing_plan table
  // need so we can search and return total number of meeting rooms
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async updateEstimatedAmounts() {
    const pricingPlansToUpdate: PricingPlan[] = [];
    const allPricingPlans = await this.repository.findAll();
    for (let pricingPlan of allPricingPlans) {
      const newEstimatedAmmount = await this.exchangeRateApi.convert(
        pricingPlan.currency,
        'EUR',
        pricingPlan.amount,
      );
      if (Math.abs(newEstimatedAmmount - pricingPlan.estimatedAmount) > 1) {
        pricingPlan.estimatedAmount = newEstimatedAmmount;
        pricingPlansToUpdate.push(pricingPlan);
      }
    }
    await this.repository.updateMany(pricingPlansToUpdate);
  }
}
