import * as request from 'supertest';
import { app } from './setup/create-app-testing-module';
import { Repository } from 'typeorm';
import { MeetingRoom } from '../src/modules/meeting-rooms/meeting-rooms.model';
import { getRepositoryToken } from '@nestjs/typeorm';
import {
  mockAccesibilityAndCertification,
  mockAmenities,
  mockCancellationPolicyForMeetingRoom,
  mockCitiesForMeetingRoom,
  mockCityNeighborhood,
  mockMeetingRoomData,
  mockVenueOfferings,
} from './setup/meeting-rooms/mocks/meetingRoomMockData';
import { findAllAndDelete } from '../src/utils';
import { City } from '../src/modules/geo/city/city.model';
import { CityNeighborhood } from '../src/modules/geo/city-neighborhoods/city-neighborhoods.model';
import { NotFoundException } from '@nestjs/common';
import { Location } from '../src/modules/geo/location/location.model';
import { CancellationPolicy } from '../src/modules/cancellation-policy/cancellation-policy.model';
import { v4 as uuidv4 } from 'uuid';
import { Amenity } from '../src/modules/amenity/amenity.model';
import { VenueOffer } from '../src/modules/venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../src/modules/accessibilty-and-certification/accessibilty-and-certification.model';
import { IDMSService } from '../src/modules/idms/idms.service';

describe('MeetingRoomController', () => {
  const BASE_URL = '/api/v1/meeting-rooms';
  let meetingRoomsRepository: Repository<MeetingRoom>;
  let cityRepository: Repository<City>;
  let cityNeighborhoodRepository: Repository<CityNeighborhood>;
  let locationRepository: Repository<Location>;
  let cancellationPolicyRepository: Repository<CancellationPolicy>;
  let amenityRepository: Repository<Amenity>;
  let venueOfferRepository: Repository<VenueOffer>;
  let accessibilityAndCertificationRepository: Repository<AccessibiltyAndCertification>;

  beforeAll(() => {
    const idmsService = app.get(IDMSService); // mocked call to IDMS
    idmsService.verifyToken = jest.fn().mockResolvedValue(true);

    cityRepository = app.get(getRepositoryToken(City));
    cityNeighborhoodRepository = app.get(getRepositoryToken(CityNeighborhood));
    locationRepository = app.get(getRepositoryToken(Location));
    meetingRoomsRepository = app.get(getRepositoryToken(MeetingRoom));
    cancellationPolicyRepository = app.get(
      getRepositoryToken(CancellationPolicy),
    );

    amenityRepository = app.get(getRepositoryToken(Amenity));
    venueOfferRepository = app.get(getRepositoryToken(VenueOffer));
    accessibilityAndCertificationRepository = app.get(
      getRepositoryToken(AccessibiltyAndCertification),
    );
  });

  beforeEach(async () => {
    await findAllAndDelete(accessibilityAndCertificationRepository);
    await findAllAndDelete(venueOfferRepository);
    await findAllAndDelete(amenityRepository);
    await findAllAndDelete(meetingRoomsRepository);
    await findAllAndDelete(locationRepository);
    await findAllAndDelete(cityNeighborhoodRepository);
    await findAllAndDelete(cityRepository);
    await findAllAndDelete(cancellationPolicyRepository);

    const savedCities = await cityRepository.save(mockCitiesForMeetingRoom);
    for (const neighborhood of mockCityNeighborhood) {
      const savedCity = savedCities.find(
        (city) => city.id === neighborhood.cityId,
      );
      if (!savedCity) {
        throw new NotFoundException(
          '[MeetingRoomController] not found city in e2e test initialization',
        );
      }
      const toSaveNeighborhood: CityNeighborhood = {
        id: undefined as unknown as string,
        name: neighborhood.name,
        city: savedCity,
      };
      await cityNeighborhoodRepository.save(toSaveNeighborhood);
    }

    // create cancelation policy
    cancellationPolicyRepository.save(mockCancellationPolicyForMeetingRoom);

    // create amenities
    for (const mockAmenity of mockAmenities) {
      await amenityRepository.save(mockAmenity);
    }

    // creat venue offerings
    for (const venueOffer of mockVenueOfferings) {
      await venueOfferRepository.save(venueOffer);
    }

    // create accessibility and certification
    for (const accesiblityAndCertificaon of mockAccesibilityAndCertification) {
      await accessibilityAndCertificationRepository.save(
        accesiblityAndCertificaon,
      );
    }
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new meeting room and return the created room', async () => {
      return request(app.getHttpServer())
        .post(BASE_URL)
        .set('Authorization', 'mockJWT')
        .send(mockMeetingRoomData)
        .expect((response) => {
          expect(response.status).toEqual(201);
          expect(response.body).toBeDefined();

          const createdMeetingRoom = response.body as MeetingRoom;
          expect(createdMeetingRoom).toBeDefined();
          expect(createdMeetingRoom?.id).toBeDefined();

          // TODO: assert all props of created meeting room
          // assert all services are called (location, cancellationPolicy........)
        });
    });
  });

  describe('getById', () => {
    let meetingRoomId: string | undefined;

    beforeEach(async () => {
      // create meeting room and store id to meetingRoomId
      const response = await request(app.getHttpServer())
        .post(BASE_URL)
        .set('Authorization', 'mockJWT')
        .send(mockMeetingRoomData);
      meetingRoomId = (response.body as MeetingRoom)?.id as string;
    });

    afterEach(async () => {
      if (meetingRoomId) {
        await meetingRoomsRepository.delete(meetingRoomId);
        meetingRoomId = undefined;
      }
    });

    it('should return a single meeting room by id', async () => {
      return request(app.getHttpServer())
        .get(`${BASE_URL}/${meetingRoomId}`)
        .expect((response) => {
          expect(response.status).toBe(200);
          expect((response.body as MeetingRoom)?.id).toBe(meetingRoomId);
        });
    });

    it('should not return a single meeting room by id if there is no meeting room for this id', async () => {
      const invalidId = uuidv4();

      return request(app.getHttpServer())
        .get(`${BASE_URL}/${invalidId}`)
        .expect((response) => {
          expect(response.status).toBe(200);
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          expect(response.body?.id).not.toBeDefined();
        });
    });
  });

  describe('update', () => {
    it('should update an existing meeting room and return the updated room', async () => {
      // TODO
    });
  });

  describe('delete', () => {
    let meetingRoomId: string | undefined;

    beforeEach(async () => {
      // create meeting room and store id to meetingRoomId
      const response = await request(app.getHttpServer())
        .post(BASE_URL)
        .set('Authorization', 'mockJWT')
        .send(mockMeetingRoomData);
      meetingRoomId = (response.body as MeetingRoom)?.id as string;
    });

    afterEach(async () => {
      if (meetingRoomId) {
        await meetingRoomsRepository.delete(meetingRoomId);
        meetingRoomId = undefined;
      }
    });

    it('should delete a meeting room by id', async () => {
      const meetingRoomBeforeDelete = await meetingRoomsRepository.findOneBy({
        id: meetingRoomId,
      });

      expect(meetingRoomBeforeDelete).toBeTruthy();

      const response = await request(app.getHttpServer())
        .delete(`${BASE_URL}/${meetingRoomId}`)
        .set('Authorization', 'mockJWT');

      expect(response.status).toBe(200);

      const meetingRoomAfterDelete = await meetingRoomsRepository.findOneBy({
        id: meetingRoomId,
      });

      expect(meetingRoomAfterDelete).toBeFalsy();
    });
  });
});
