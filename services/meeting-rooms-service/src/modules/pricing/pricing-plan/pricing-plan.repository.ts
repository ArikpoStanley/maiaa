import { Injectable, NotFoundException } from '@nestjs/common';
import { PricingPlan } from './pricing-plan.model';
import { PricingPlanRepository } from './pricing-plan.repository.interface';
import { DataSource, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TypeORMPricingPlanRepository implements PricingPlanRepository {
  constructor(
    @InjectRepository(PricingPlan)
    private repository: Repository<PricingPlan>,
    private readonly dataSource: DataSource,
  ) {}

  findAll(): Promise<PricingPlan[]> {
    return this.repository.find();
  }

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

  async updateMany(pricingPlans: PricingPlan[]): Promise<PricingPlan[]> {
    const queryRunner = this.dataSource.createQueryRunner();
    let retVal: PricingPlan[] = [];

    try {
      await queryRunner.startTransaction();
      for (const pricingPlan of pricingPlans) {
        const oldPricingPlan = await queryRunner.manager.findOneBy(
          PricingPlan,
          { id: pricingPlan.id as string },
        );
        if (!oldPricingPlan) {
          throw new NotFoundException(
            `[TypeORMPricingPlanRepository] not found with id ${pricingPlan.id}`,
          );
        }
        const updatedPricingPlan = {
          ...oldPricingPlan,
          ...pricingPlan,
        };
        retVal.push(updatedPricingPlan);
      }
      retVal = await queryRunner.manager.save(retVal);
      await queryRunner.commitTransaction();
    } catch {
      await queryRunner.rollbackTransaction();
      retVal = [];
    } finally {
      queryRunner.release();
    }
    return retVal;
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
