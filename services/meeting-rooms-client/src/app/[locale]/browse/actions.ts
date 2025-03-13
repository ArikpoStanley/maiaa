'use server';

import { searchMeetingRooms } from '@/data/apis/search-meeting-rooms';
import { SearchParams } from './types/search-params';

export async function getMeetingRooms(searchParams: SearchParams) {
  const results = await searchMeetingRooms(searchParams);

  return results;
}
