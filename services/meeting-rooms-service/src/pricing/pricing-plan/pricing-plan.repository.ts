import { Injectable, NotFoundException } from '@nestjs/common';
import { PricingPlan } from './pricing-plan.model';
import { PricingPlanRepository } from './pricing-plan.repository.interface';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TypeORMPricingPlanRepository implements PricingPlanRepository {
  constructor(
    @InjectRepository(PricingPlan)
    private repository: Repository<PricingPlan>,
  ) {}

  findOneById(id: string): Promise<PricingPlan | null> {
    return this.repository.findOneBy({ id });
  }
  create(pricingPlan: PricingPlan): Promise<PricingPlan> {
    return this.repository.save(pricingPlan);
  }
  async update(pricingPlan: PricingPlan): Promise<PricingPlan> {
    const oldPricingPlan = await this.findOneById(pricingPlan.id as string);
    if (!oldPricingPlan) {
      throw new NotFoundException(
        `[TypeORMPricingPlanRepository] not found with id ${pricingPlan.id}`,
      );
    }

    return this.repository.save({
      ...oldPricingPlan,
      ...pricingPlan,
    });
  }
  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
