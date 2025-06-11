'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useMeetingRoomStore } from '../stores/useMeetingRoomStore';
import { MeetingRoomDetails } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetails';
import Loading from '../loading';

function DetailsPage() {
  const { id } = useParams();

  const meetingRoom = useMeetingRoomStore(state => state.meetingRoom);
  const setMeetingRoom = useMeetingRoomStore(state => state.setMeetingRoom);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) return;

    fetch(`https://mock-api.maiaa.app/meetingRooms/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then(data => {
        setMeetingRoom(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setError(err);
        setLoading(false);
      });
  }, [id, setMeetingRoom]);

  if (loading)
    return (
      <div>
        <Loading />
      </div>
    );
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      {/* {meetingRoom && (
        <div className="mb-6 pb-4 border-b">
          <h2 className="text-lg font-semibold text-gray-500">(Checking store on DetailsPage.tsx)</h2>
          <h1 className="text-3xl font-bold">{meetingRoom.title}</h1>
        </div>
      )} */}

      <MeetingRoomDetails />
    </>
  );
}

export default DetailsPage;
