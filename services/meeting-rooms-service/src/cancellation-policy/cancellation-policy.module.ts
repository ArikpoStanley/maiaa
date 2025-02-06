import { Module } from '@nestjs/common';
import { CancellationPolicyService } from './cancellation-policy.service';
import { CANCELLATION_POLICY_REPOSITORY } from './cancellation-policy.constants';
import { TypeORMCancellationPolicyRepository } from './cancellation-policy.repository';
import { CancellationPolicy } from './cancellation-policy.model';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([CancellationPolicy])],
  providers: [
    {
      provide: CANCELLATION_POLICY_REPOSITORY,
      useClass: TypeORMCancellationPolicyRepository,
    },
    CancellationPolicyService,
  ],
  exports: [CancellationPolicyService],
})
export class CancellationPolicyModule {}
