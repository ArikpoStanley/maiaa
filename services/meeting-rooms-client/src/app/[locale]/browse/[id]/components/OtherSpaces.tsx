import { OTHER_SPACES_BY_THIS_HOST } from '@/app/[locale]/browse/[id]/components/mocks/mocks';
import { MeetingRoomCard } from '@/app/[locale]/browse/components/MeetingRoomCard';

export const OtherSpaces = () => {
  return (
    <>
      <div className="desktop:hidden">
        <OtherSpacesMobile />
      </div>
      <div className="hidden desktop:block">
        <OtherSpacesDesktop />
      </div>
    </>
  );
};

const OtherSpacesMobile = () => {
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

const OtherSpacesDesktop = () => {
  return (
    <div>
      <div className="flex gap-12 overflow-x-auto">
        {OTHER_SPACES_BY_THIS_HOST.map(space => (
          <div className="w-[400px]" key={space.id}>
            <MeetingRoomCard meetingRoom={space} />
          </div>
        ))}
      </div>
    </div>
  );
};
