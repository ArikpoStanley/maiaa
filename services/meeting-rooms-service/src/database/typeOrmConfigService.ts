import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { MeetingRoom } from '../modules/meeting-rooms/meeting-rooms.model';
import { CancellationPolicy } from '../modules/cancellation-policy/cancellation-policy.model';
import { City } from '../modules/geo/city/city.model';
import { CityNeighborhood } from '../modules/geo/city-neighborhoods/city-neighborhoods.model';
import { PricingPlan } from '../modules/pricing/pricing-plan/pricing-plan.model';
import { Location } from '../modules/geo/location/location.model';
import { Environment } from '../config/config.validator';
import { Amenity } from '../modules/amenity/amenity.model';
import { VenueOffer } from '../modules/venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../modules/accessibilty-and-certification/accessibilty-and-certification.model';
import { AddOn } from '../modules/add-on/add-on.model';
import { HostStatistics } from '../modules/host-statistics/host-statistics.model';
import { BookingRequest } from '../modules/meeting-room-booking/booking-request.model';
import { BookingRequestItem } from '../modules/meeting-room-booking/booking-request-item.model';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const environment = this.configService.get<Environment>('NODE_ENV');
    const seedDatabase = this.configService.getOrThrow('SEED_DATABASE');
    const isProductionEnv =
      environment === Environment.prod || environment === Environment.staging;

    return {
      type: 'postgres',
      host: this.configService.get('DATABASE_HOST'),
      port: Number(this.configService.get('DATABASE_PORT')) || 5432, //TODO: in config.valitor.ts we have default port specified
      username: this.configService.get('DATABASE_USERNAME'),
      password: this.configService.get('DATABASE_PASSWORD'),
      database: this.configService.get('DATABASE_NAME'),
      entities: [
        MeetingRoom,
        CancellationPolicy,
        City,
        CityNeighborhood,
        Location,
        PricingPlan,
        Amenity,
        VenueOffer,
        AccessibiltyAndCertification,
        AddOn,
        HostStatistics,
        BookingRequest,
        BookingRequestItem,
      ],
      dropSchema: seedDatabase === 1,
      synchronize: environment !== Environment.prod,

      ...(isProductionEnv && {
        extra: {
          ssl: {
            rejectUnauthorized: false,
          },
        },
      }),
    };
  }
}
