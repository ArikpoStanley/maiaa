import { Module } from '@nestjs/common';
import { MeetingRoomController } from './http/meeting-rooms.controller';
import { MeetingRoomsService } from './meeting-rooms.service';
import { TypeORMMeetingRoomRepository } from './meeting-rooms.repository';
import { MEETING_ROOMS_REPOSITORY } from './meeting-rooms.constants';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeetingRoom } from './meeting-rooms.model';
import { AmenityModule } from '../amenity/amenity.module';
import { CancellationPolicyModule } from '../cancellation-policy/cancellation-policy.module';
import { PricingPlanModule } from '../pricing/pricing-plan/pricing-plan.module';
import { GeoModule } from '../geo/geo.module';
import { VenueOfferModule } from '../venue-offer/venue-offer.module';
import { AccessibiltyAndCertificationModule } from '../accessibilty-and-certification/accessibilty-and-certification.module';
import { IdmsModule } from '../idms/idms.module';
import { HostStatisticsModule } from '../host-statistics/host-statistics.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MeetingRoom]),
    AmenityModule,
    CancellationPolicyModule,
    PricingPlanModule,
    GeoModule,
    VenueOfferModule,
    AccessibiltyAndCertificationModule,
    IdmsModule,
    HostStatisticsModule,
  ],
  providers: [
    MeetingRoomsService,
    {
      provide: MEETING_ROOMS_REPOSITORY,
      useClass: TypeORMMeetingRoomRepository,
    },
  ],
  exports: [
    MeetingRoomsService,
    {
      provide: MEETING_ROOMS_REPOSITORY,
      useClass: TypeORMMeetingRoomRepository,
    },
  ],
  controllers: [MeetingRoomController],
})
export class MeetingRoomsModule {}
