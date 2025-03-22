import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { HostStatistics } from './host-statistics.model';
import { HOST_STATISTICS_REPOSITORY } from './host-statistics.constants';
import { TypeORMHostStatisticsRepository } from './host-statistcs.repostory';

@Injectable()
export class HostStatisticsService {
  constructor(
    @Inject(HOST_STATISTICS_REPOSITORY)
    private hostStatisticsRepository: TypeORMHostStatisticsRepository,
  ) {}

  public async findOneByHostId(hostId: string): Promise<HostStatistics | null> {
    return this.hostStatisticsRepository.findOneByHostId(hostId);
  }

  public async findHostAverageResponseTime(
    hostId: string,
  ): Promise<HostStatistics['averageResponseTime']> {
    const hostStatistics = await this.findOneByHostId(hostId);
    if (!hostStatistics) {
      throw new NotFoundException(
        `[HostStatisticsService] - findHostAverageResponseTime not found for host id ${hostId}`,
      );
    }
    return hostStatistics.averageResponseTime;
  }
}
