import { Module } from '@nestjs/common';
import { AmenityService } from './amenity.service';
import { AMENITY_REPOSITORY } from './amenity.constants';
import { TypeORMAmenityRepository } from './amenity.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Amenity } from './amenity.model';

@Module({
  imports: [TypeOrmModule.forFeature([Amenity])],
  providers: [
    { provide: AMENITY_REPOSITORY, useClass: TypeORMAmenityRepository },
    AmenityService,
  ],
  exports: [AmenityService],
})
export class AmenityModule {}
