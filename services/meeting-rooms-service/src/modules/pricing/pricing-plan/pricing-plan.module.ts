import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PricingPlanService } from './pricing-plan.service';
import { PRICING_PLAN_REPOSITORY } from './pricing-plan.constants';
import { TypeORMPricingPlanRepository } from './pricing-plan.repository';
import { PricingPlan } from './pricing-plan.model';
import { ExchangeRatesModule } from '../../exchange-rates-api/exchange-rates.module';

@Module({
  imports: [TypeOrmModule.forFeature([PricingPlan]), ExchangeRatesModule],
  providers: [
    {
      provide: PRICING_PLAN_REPOSITORY,
      useClass: TypeORMPricingPlanRepository,
    },
    PricingPlanService,
  ],
  exports: [PricingPlanService],
})
export class PricingPlanModule {}
