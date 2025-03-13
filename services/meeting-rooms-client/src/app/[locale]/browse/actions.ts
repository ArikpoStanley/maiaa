'use server';

import { searchMeetingRooms } from '@/data/apis/search-meeting-rooms';
import { SearchParams } from './types/search-params';

export async function getMeetingRooms(searchParams: SearchParams) {
  return await searchMeetingRooms(searchParams);
}
