import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validate } from '../config/config.validator';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeetingRoomsSearchModule } from './meeting-rooms-search/meeting-rooms-search.module';
import { TypeOrmConfigService } from '../database/typeOrmConfigService';
import { MeetingRoomsModule } from './meeting-rooms/meeting-rooms.module';
import { GeoModule } from './geo/geo.module';
import { CancellationPolicyModule } from './cancellation-policy/cancellation-policy.module';
import { AmenityModule } from './amenity/amenity.module';
import { PricingPlanModule } from './pricing/pricing-plan/pricing-plan.module';
import { IdmsModule } from './idms/idms.module';
import { ScheduleModule } from '@nestjs/schedule';
import { ExchangeRatesModule } from './exchange-rates-api/exchange-rates.module';
import { VenueOfferModule } from './venue-offer/venue-offer.module';
import { AccessibiltyAndCertificationModule } from './accessibilty-and-certification/accessibilty-and-certification.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from '../auth/auth.guard';
import { TelemetryModule } from './telemetry/telemetry.module';
import { HostStatisticsModule } from './host-statistics/host-statistics.module';
import { MeetingRoomBookingModule } from './meeting-room-booking/meeting-room-booking.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`.env.${process.env.NODE_ENV}`, '.env'],
      validate: validate,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useClass: TypeOrmConfigService,
    }),
    MeetingRoomsSearchModule,
    MeetingRoomsModule,
    GeoModule,
    PricingPlanModule,
    CancellationPolicyModule,
    AmenityModule,
    IdmsModule,
    ExchangeRatesModule,
    VenueOfferModule,
    AccessibiltyAndCertificationModule,
    TelemetryModule,
    HostStatisticsModule,
    MeetingRoomBookingModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
