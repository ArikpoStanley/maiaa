import { useTranslation } from 'react-i18next';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { MeetingRoomDetailsSectionEnum } from '@/app/[locale]/browse/[id]/enums/meeting-room-details-section.enum';
import { MEETING_ROOM_DETAILS_SECTIONS } from '@/app/[locale]/browse/[id]/constants/meeting-room-details-sections';
import { useContext } from 'react';
import { BookingContext } from '@/app/[locale]/(shared)/providers/BookingProvider';
import { MeetingRoomDetailsHeaderButton } from './MeetingRoomDetailsHeaderButton';

interface IProps {
  title: string;
  activeSection: MeetingRoomDetailsSectionEnum;
  onChangeSection: (section: MeetingRoomDetailsSectionEnum) => void;
}

export const MeetingRoomDetailsHeader = ({ title, activeSection, onChangeSection }: IProps) => {
  const { t } = useTranslation();
  const { setIsBookingModalOpen } = useContext(BookingContext);

  return (
    <header className="px-10 py-5 flex justify-between text-strong bg-white items-center">
      <p className="text-display-xs mr-5 leading-8 truncate">{title}</p>

      <div 
        className="flex gap-2 overflow-x-auto flex-shrink flex-grow justify-center" 
        style={{ 
          scrollbarWidth: 'none', /* Firefox */
          msOverflowStyle: 'none'  /* IE and Edge */
        }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        {MEETING_ROOM_DETAILS_SECTIONS.map(section => (
          <MeetingRoomDetailsHeaderButton
            key={section.id}
            className={activeSection === section.id ? 'text-strong text-label-sm font-semibold' : ''}
            label={t(section.label)}
            onClick={() => onChangeSection(section.id)}
          />
        ))}
      </div>

      <Button 
        label={t('browse:details.sendRequest')} 
        onClick={() => setIsBookingModalOpen(true)} 
        className="flex-shrink-0 whitespace-nowrap ml-2"
      />
    </header>
  );
};
