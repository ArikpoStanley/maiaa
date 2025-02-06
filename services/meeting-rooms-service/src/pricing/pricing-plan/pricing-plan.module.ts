import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PricingPlanService } from './pricing-plan.service';
import { PRICING_PLAN_REPOSITORY } from './pricing-plan.constants';
import { TypeORMPricingPlanRepository } from './pricing-plan.repository';
import { PricingPlan } from './pricing-plan.model';

@Module({
  imports: [TypeOrmModule.forFeature([PricingPlan])],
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
