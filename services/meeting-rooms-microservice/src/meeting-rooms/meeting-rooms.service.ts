import {
  Inject,
  Injectable,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { MeetingRoomRepository } from './meeting-rooms.repository.interface';
import { MEETING_ROOMS_REPOSITORY } from './meeting-rooms.constants';
import { MeetingRoom } from './meeting-rooms.model';
import { CreateMeetingRoomDTO } from './http/dto/create-meeting-room.dto';
import { LocationService } from '../geo/location/location.service';
import { Gallery } from './gallery/gallery.interface';
import { CancellationPolicyService } from '../cancellation-policy/cancellation-policy.service';
import { AmenityService } from '../amenity/amenity.service';
import { Amenity } from '../amenity/amenity.model';
import { ActivityService } from '../activity/acitivity.service';
import { MeetingRoomActivity } from './activity/meeting-rooms-activitity.interface';
import { PricingPlanService } from '../pricing/pricing-plan/pricing-plan.service';
import { UpdateMeetingRoomDTO } from './http/dto/update-meeting-room.dto';

@Injectable()
export class MeetingRoomsService {
  constructor(
    @Inject(MEETING_ROOMS_REPOSITORY)
    private meetingRoomsRepository: MeetingRoomRepository,
    private locationService: LocationService,
    private cancellationPolicyService: CancellationPolicyService,
    private amenityService: AmenityService,
    private activityService: ActivityService,
    private pricingPlanService: PricingPlanService,
  ) {}

  async findOneById(id: string) {
    return this.meetingRoomsRepository.findOneById(id);
  }

  private createNewGallery(payload: CreateMeetingRoomDTO['gallery']): Gallery {
    const newGallery: Gallery = { images: [] };

    for (const galleryImage of payload) {
      newGallery.images.push(galleryImage);
    }
    return newGallery;
  }

  private async createAmenities(
    payload: CreateMeetingRoomDTO['amenities'],
  ): Promise<Amenity[]> {
    const retVal: Amenity[] = [];
    const allAmenityNames = new Set(
      (await this.amenityService.findAll()).map((amenity) => amenity.name),
    );

    for (const amenityToAdd of payload) {
      if (allAmenityNames.has(amenityToAdd.name)) {
        retVal.push(amenityToAdd);
      }
    }
    return retVal;
  }

  private async createActivities(payload: MeetingRoomActivity[]) {
    const retVal: MeetingRoomActivity[] = [];
    const allActivitiyNames = new Set(
      (await this.activityService.findAll()).map((activity) => activity.name),
    );

    for (const activityToAdd of payload) {
      if (allActivitiyNames.has(activityToAdd.name)) {
        retVal.push(activityToAdd);
      }
    }
    return retVal;
  }

  //TODO: should be single transaction since it is updating more then on db table
  async create(newMeetingRoomDTO: CreateMeetingRoomDTO) {
    const newGallery = this.createNewGallery(newMeetingRoomDTO.gallery);

    const primaryLocation = await this.locationService.create(
      newMeetingRoomDTO.primaryLocation,
    );
    const secondaryLocation = await this.locationService.create(
      newMeetingRoomDTO.secondaryLocation,
    );

    const cancellationPolicy =
      await this.cancellationPolicyService.findOneByName(
        newMeetingRoomDTO.cancellationPolicy.name,
      );

    if (!cancellationPolicy) {
      throw new NotFoundException(
        `[meetingRoomsService] - not found cancelation policy named ${newMeetingRoomDTO.cancellationPolicy.name}`,
      );
    }

    const amenities = await this.createAmenities(newMeetingRoomDTO.amenities);
    const activities = await this.createActivities(
      newMeetingRoomDTO.activities,
    );

    const pricingPlans = await this.pricingPlanService.create(
      newMeetingRoomDTO.pricing,
    );

    const newMeetingRoom: MeetingRoom = {
      name: newMeetingRoomDTO.name,
      about: newMeetingRoomDTO.about,
      gallery: newGallery,
      primaryLocation: primaryLocation,
      secondaryLocation: secondaryLocation,
      capacity: newMeetingRoomDTO.capacity,
      availability: newMeetingRoomDTO.availability,
      size: newMeetingRoomDTO.size,
      host: newMeetingRoomDTO.host,
      pricingPlans: pricingPlans,
      amenities,
      addOns: [], //TODO: what are add-ons??
      styles: newMeetingRoomDTO.styles, //TODO: do we need collection in database for this or we can read if from config file?
      eventTypes: newMeetingRoomDTO.eventTypes,
      activities,
      transportation: newMeetingRoomDTO.transportation,
      transitionTime: newMeetingRoomDTO.transitionTime, // TODO: do we need this, can we merge it with transportation
      cancellationPolicy,
      accessibiltyAndCertifications:
        newMeetingRoomDTO.accessibiltyAndCertifications,
      venueOfferings: newMeetingRoomDTO.venueOfferings,
    };

    return this.meetingRoomsRepository.create(newMeetingRoom);
  }

  // should accept DTO and save all related entites
  update(_updateMeetingRoom: UpdateMeetingRoomDTO) {
    throw new NotImplementedException('meeting-rooms-service update');
    // return this.meetingRoomsRepository.update(updateMeetingRoom);
  }

  async delete(id: string) {
    return this.meetingRoomsRepository.delete(id);
  }
}
