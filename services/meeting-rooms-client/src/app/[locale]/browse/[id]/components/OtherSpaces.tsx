import { OTHER_SPACES_BY_THIS_HOST } from '@/app/[locale]/browse/[id]/components/mocks/mocks';
import { MeetingRoomCard } from '@/app/[locale]/browse/components/MeetingRoomCard';

export const OtherSpaces = () => {
  return (
    <>
      {OTHER_SPACES_BY_THIS_HOST.map(space => (
        <div key={space.id} className="mb-8">
          <MeetingRoomCard meetingRoom={space} />
        </div>
      ))}
    </>
  );
};
