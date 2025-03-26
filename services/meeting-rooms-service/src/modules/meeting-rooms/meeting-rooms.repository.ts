import { InjectRepository } from '@nestjs/typeorm';
import { MeetingRoomRepository } from './meeting-rooms.repository.interface';
import { MeetingRoom } from './meeting-rooms.model';
import { Repository } from 'typeorm';

export class TypeORMMeetingRoomRepository implements MeetingRoomRepository {
  constructor(
    @InjectRepository(MeetingRoom)
    private meetingRoomsRepository: Repository<MeetingRoom>,
  ) {}

  async findAll(): Promise<MeetingRoom[]> {
    return this.meetingRoomsRepository.find({
      relations: [
        'primaryLocation',
        'secondaryLocation',
        'pricingPlans',
        'venueOffers',
        'amenities',
        'accessibiltyAndCertifications',
        'cancellationPolicy',
        'addOns',
      ],
    });
  }

  async findOneById(id: string): Promise<MeetingRoom | null> {
    return this.meetingRoomsRepository.findOne({
      where: { id },
      relations: [
        'primaryLocation',
        'secondaryLocation',
        'pricingPlans',
        'venueOffers',
        'amenities',
        'accessibiltyAndCertifications',
        'cancellationPolicy',
        'addOns',
      ],
    });
  }

  async create(meetingRoom: MeetingRoom): Promise<MeetingRoom> {
    return this.meetingRoomsRepository.save(meetingRoom);
  }

  update(meetingRoom: MeetingRoom): Promise<MeetingRoom> {
    return this.meetingRoomsRepository.save(meetingRoom);
  }

  async delete(id: string): Promise<void> {
    await this.meetingRoomsRepository.delete({ id });
  }
}
