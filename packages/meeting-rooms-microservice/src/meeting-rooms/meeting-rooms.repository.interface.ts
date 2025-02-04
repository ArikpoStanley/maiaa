import { MeetingRoom } from './meeting-rooms.model.js';

export interface MeetingRoomRepository {
  findAll(): Promise<MeetingRoom[]>;
  findOneById(id: string): Promise<MeetingRoom | null>;
  create(meetingRoom: MeetingRoom): Promise<MeetingRoom>;
  update(meetingRoom: MeetingRoom): Promise<MeetingRoom>;
  delete(id: string): Promise<void>;
}
