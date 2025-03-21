import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HostStatisticsService } from './host-statistics.service';
import { HostStatistics } from './host-statistics.model';
import { HOST_STATISTICS_REPOSITORY } from './host-statistics.constants';
import { TypeORMHostStatisticsRepository } from './host-statistcs.repostory';

@Module({
  imports: [TypeOrmModule.forFeature([HostStatistics])],
  providers: [
    HostStatisticsService,
    {
      provide: HOST_STATISTICS_REPOSITORY,
      useClass: TypeORMHostStatisticsRepository,
    },
  ],
  exports: [HostStatisticsService],
})
export class HostStatisticsModule {}
