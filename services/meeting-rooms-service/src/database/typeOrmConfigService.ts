import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { CancellationPolicy } from '../cancellation-policy/cancellation-policy.model';
import { City } from '../geo/city/city.model';
import { CityNeighborhood } from '../geo/city-neighborhoods/city-neighborhoods.model';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';
import { Location } from '../geo/location/location.model';
import { Environment } from '../config/config.validator';
import { Amenity } from '../amenity/amenity.model';
import { VenueOffer } from '../venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../accessibilty-and-certification/accessibilty-and-certification.model';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: this.configService.get('DATABASE_HOST'),
      port: this.configService.get('DATABASE_PORT'),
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
      ],
      synchronize:
        this.configService.get('NODE_ENV') != Environment.prod ? true : false,
    };
  }
}
