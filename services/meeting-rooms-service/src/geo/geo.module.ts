import { Module } from '@nestjs/common';
import { LocationService } from './location/location.service';
import { CityService } from './city/city.service';
import { CityNeighborhoodService } from './city-neighborhoods/city-neighborhoods.service';
import { CITY_REPOSITORY } from './city/city.constants';
import { TypeORMCityRepository } from './city/city.repository';
import { CITY_NEIGHBORHOOD_REPOSITORY } from './city-neighborhoods/city-neighborhoods.constants';
import { LOCATION_REPOSITORY } from './location/location.constants';
import { TypeORMLocationRepository } from './location/location.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { City } from './city/city.model';
import { CityNeighborhood } from './city-neighborhoods/city-neighborhoods.model';
import { Location } from './location/location.model';
import { TyepORMCityNeighborhoodRepository } from './city-neighborhoods/city-neighborhoods.repository';
import { LocationSearchService } from './location-search/location-search.service';
import { LocationSearchController } from './location-search/http/location-search.controller';
import { TypeORMLocationSearchRepository } from './location-search/location-search.repository';
import { LOCATION_SEARCH_REPOSITORY } from './location-search/location-search.constants';

@Module({
  imports: [
    TypeOrmModule.forFeature([City]),
    TypeOrmModule.forFeature([CityNeighborhood]),
    TypeOrmModule.forFeature([Location]),
  ],
  providers: [
    { provide: CITY_REPOSITORY, useClass: TypeORMCityRepository },
    CityService,
    {
      provide: CITY_NEIGHBORHOOD_REPOSITORY,
      useClass: TyepORMCityNeighborhoodRepository,
    },
    CityNeighborhoodService,
    { provide: LOCATION_REPOSITORY, useClass: TypeORMLocationRepository },
    LocationService,
    {
      provide: LOCATION_SEARCH_REPOSITORY,
      useClass: TypeORMLocationSearchRepository,
    },
    LocationSearchService,
  ],
  controllers: [LocationSearchController],
  exports: [LocationService, CityService, CityNeighborhoodService],
})
export class GeoModule {}
