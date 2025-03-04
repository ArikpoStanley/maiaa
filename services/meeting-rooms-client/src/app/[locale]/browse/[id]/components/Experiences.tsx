import { EXPERIENCES } from '@/app/[locale]/browse/[id]/components/mocks/mocks';
import { MeetingRoomDetailsCard } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsCard';

export const Experiences = () => {
  return (
    <>
      {EXPERIENCES.map((experience, index) => (
        <div key={experience.name} className={index !== EXPERIENCES.length - 1 ? 'mb-8' : ''}>
          <MeetingRoomDetailsCard {...experience} />
        </div>
      ))}
    </>
  );
};
