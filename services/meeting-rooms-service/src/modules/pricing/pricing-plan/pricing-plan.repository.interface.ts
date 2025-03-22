import { PricingPlan } from './pricing-plan.model';

export interface PricingPlanRepository {
  findAll(): Promise<PricingPlan[]>;
  findOneById(id: string): Promise<PricingPlan | null>;
  create(pricingPlan: PricingPlan): Promise<PricingPlan>;
  update(pricingPlan: PricingPlan): Promise<PricingPlan>;
  updateMany(pricingPlans: PricingPlan[]): Promise<PricingPlan[]>;
  delete(id: string): Promise<void>;
}
