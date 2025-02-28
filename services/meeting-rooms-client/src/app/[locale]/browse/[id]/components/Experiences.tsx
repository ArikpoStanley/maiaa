import { useTranslation } from 'react-i18next';
import { EXPERIENCES } from '@/app/[locale]/browse/[id]/components/mocks/mocks';
import { MeetingRoomDetailsCard } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsCard';

export const Experiences = () => {
  const { t } = useTranslation();

  return (
    <>
      <p className="text-display-sm font-medium text-strong">{t('browse:details.experiences')}</p>
      <p className="text-body-md mt-2 text-default mb-6">{t('browse:details.experiencesDescription')}</p>
      {EXPERIENCES.map((experience, index) => (
        <div key={experience.name} className={index !== EXPERIENCES.length - 1 ? 'mb-8' : ''}>
          <MeetingRoomDetailsCard {...experience} />
        </div>
      ))}
    </>
  );
};
