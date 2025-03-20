import { MeetingRoomDetailsCard } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsCard';
import { ExperienceType } from '../../types/experience.type';
import { ShowMore } from '../../components/ShowMore';

interface IProps {
  experiences: ExperienceType[];
}

export const Experiences = ({ experiences }: IProps) => {
  return (
    <ShowMore
      elements={experiences.map(experience => (
        <MeetingRoomDetailsCard {...experience} />
      ))}
      showAllText="browse:details.showAllExperiences"
      showLessText="browse:details.showLessExperiences"
    />
  );
};
