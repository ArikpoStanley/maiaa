import { Module } from '@nestjs/common';
import { MeetingRoomController } from './http/meeting-rooms.controller';
import { MeetingRoomsService } from './meeting-rooms.service';
import { TypeORMMeetingRoomRepository } from './meeting-rooms.repository';
import { MEETING_ROOMS_REPOSITORY } from './meeting-rooms.constants';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeetingRoom } from './meeting-rooms.model';
import { ActivityModule } from '../activity/activity.module';
import { AmenityModule } from '../amenity/amenity.module';
import { CancellationPolicyModule } from '../cancellation-policy/cancellation-policy.module';
import { PricingPlanModule } from '../pricing/pricing-plan/pricing-plan.module';
import { GeoModule } from '../geo/geo.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MeetingRoom]),
    ActivityModule,
    AmenityModule,
    CancellationPolicyModule,
    PricingPlanModule,
    GeoModule,
  ],
  providers: [
    MeetingRoomsService,
    {
      provide: MEETING_ROOMS_REPOSITORY,
      useClass: TypeORMMeetingRoomRepository,
    },
  ],
  exports: [MeetingRoomsService],
  controllers: [MeetingRoomController],
})
export class MeetingRoomsModule {}
