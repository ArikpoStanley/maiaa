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
import { VenueOffer } from '../venue-offer/venue-offer.model';
import { VenueOfferService } from '../venue-offer/venue-offer.service';
import { AccessibiltyAndCertification } from '../accessibilty-and-certification/accessibilty-and-certification.model';
import { AccessibiltyAndCertificationService } from '../accessibilty-and-certification/accessibilty-and-certification.service';
import { IDMSService } from '../idms/idms.service';
import { HostStatisticsService } from '../host-statistics/host-statistics.service';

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
    private venueOfferService: VenueOfferService,
    private accessibilityAndCertitificationService: AccessibiltyAndCertificationService,
    private idmsService: IDMSService,
    private hostStatisticsService: HostStatisticsService,
  ) {}

  async findOneById(id: string) {
    const meetinRoom = await this.meetingRoomsRepository.findOneById(id);
    if (meetinRoom) {
      const [hostAccount, hostAverageResponseTime] = await Promise.all([
        this.idmsService.getAccountById(meetinRoom.hostId),
        this.hostStatisticsService.findHostAverageResponseTime(
          meetinRoom.hostId,
        ),
      ]);
      meetinRoom.host = {
        ...hostAccount,
        averageResponseTime: `${hostAverageResponseTime.amount} ${hostAverageResponseTime.unit}`,
      };
    }

    return meetinRoom;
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
    const amenityToAddNames = new Set(
      payload.map((amenityToAdd) => amenityToAdd.name),
    );
    const allAmenities = await this.amenityService.findAll();
    const amenitiestToAdd = allAmenities.filter((amenity) =>
      amenityToAddNames.has(amenity.name),
    );
    return amenitiestToAdd;
  }

  private async createVenueOfferings(
    payload: CreateMeetingRoomDTO['venueOfferings'],
  ): Promise<VenueOffer[]> {
    const venueOffersToAddNames = new Set(
      payload.map((venueOfferToAdd) => venueOfferToAdd.name),
    );
    const allVenueOfferings = await this.venueOfferService.getAll();
    const venueOffersToAdd = allVenueOfferings.filter((venueOffer) =>
      venueOffersToAddNames.has(venueOffer.name),
    );
    return venueOffersToAdd;
  }

  private async createAccessibiltyAndCertifications(
    payload: CreateMeetingRoomDTO['accessibiltyAndCertifications'],
  ): Promise<AccessibiltyAndCertification[]> {
    const entityToAddNames = new Set(
      payload.map((venueOfferToAdd) => venueOfferToAdd.name),
    );
    const allEntities =
      await this.accessibilityAndCertitificationService.getAll();
    const entitiesToAdd = allEntities.filter((entity) =>
      entityToAddNames.has(entity.name),
    );
    return entitiesToAdd;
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

    const pricingPlans = await this.pricingPlanService.createForMeetingRoom(
      newMeetingRoomDTO.pricing,
    );

    const venueOffers = await this.createVenueOfferings(
      newMeetingRoomDTO.venueOfferings,
    );

    const accessibiltyAndCertifications =
      await this.createAccessibiltyAndCertifications(
        newMeetingRoomDTO.accessibiltyAndCertifications,
      );

    const newMeetingRoom: Omit<MeetingRoom, 'host'> = {
      name: newMeetingRoomDTO.name,
      about: newMeetingRoomDTO.about,
      gallery: newGallery,
      primaryLocation: primaryLocation,
      secondaryLocation: secondaryLocation,
      capacity: newMeetingRoomDTO.capacity,
      availability: newMeetingRoomDTO.availability,
      size: newMeetingRoomDTO.size,
      hostId: newMeetingRoomDTO.hostId,
      pricingPlans: pricingPlans,
      amenities,
      addOns: [], //TODO: what are add-ons??
      styles: newMeetingRoomDTO.styles, //TODO: do we need collection in database for this or we can read if from config file?
      eventTypes: newMeetingRoomDTO.eventTypes,
      activities,
      nearbyLocations: newMeetingRoomDTO.nearbyLocations,
      transitionTime: newMeetingRoomDTO.transitionTime, // TODO: do we need this, can we merge it with transportation
      cancellationPolicy,
      accessibiltyAndCertifications: accessibiltyAndCertifications,
      venueOffers: venueOffers,
    };

    return this.meetingRoomsRepository.create(newMeetingRoom as MeetingRoom);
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
