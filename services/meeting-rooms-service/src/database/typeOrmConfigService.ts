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
import { AddOn } from '../add-on/add-on.model';
import { HostStatistics } from '../host-statistics/host-statistics.model';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const environment = this.configService.get<Environment>('NODE_ENV');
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
      ],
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
