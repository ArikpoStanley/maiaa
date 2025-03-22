import { Module } from '@nestjs/common';
import { MeetingRoomsSearchService } from './meeting-rooms-search.service';
import { MeetingRoomsSearchController } from './http/meeting-rooms-search.controller';
import { MEETING_ROOMS_SEARCH_REPOSITORY } from './meeting-roooms-search.constants';
import { TypeORMMeetingRoomsSearchRepository } from './meeting-rooms-search.repository';
import { GeoModule } from '../geo/geo.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { ExchangeRatesModule } from '../exchange-rates-api/exchange-rates.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MeetingRoom]),
    GeoModule,
    ExchangeRatesModule,
  ],
  providers: [
    MeetingRoomsSearchService,
    {
      provide: MEETING_ROOMS_SEARCH_REPOSITORY,
      useClass: TypeORMMeetingRoomsSearchRepository,
    },
  ],
  controllers: [MeetingRoomsSearchController],
})
export class MeetingRoomsSearchModule {}
