import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HostStatistics } from './host-statistics.model';

export class TypeORMHostStatisticsRepository {
  constructor(
    @InjectRepository(HostStatistics)
    private hostStatisticsRepostory: Repository<HostStatistics>,
  ) {}

  public async findOneByHostId(hostId: string) {
    return this.hostStatisticsRepostory.findOne({ where: { hostId: hostId } });
  }
}
