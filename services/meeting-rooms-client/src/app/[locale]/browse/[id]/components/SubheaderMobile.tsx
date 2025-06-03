import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { MeetingRoomDetailsSectionEnum } from '@/app/[locale]/browse/[id]/enums/meeting-room-details-section.enum';
import { MEETING_ROOM_DETAILS_SECTIONS } from '@/app/[locale]/browse/[id]/constants/meeting-room-details-sections';
import { useState, useRef, useEffect, useContext } from 'react';
import { ChevronDownIcon } from '@/app/[locale]/(shared)/icons/ChevronDownIcon';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { BookingContext } from '@/app/[locale]/(shared)/providers/BookingProvider';

interface IProps {
  onSectionChange?: (section: MeetingRoomDetailsSectionEnum) => void;
  activeSection?: MeetingRoomDetailsSectionEnum;
  shouldShowTitle?: boolean;
  isSticky?: boolean;
}

export const SubheaderMobile = ({
  onSectionChange,
  activeSection = MeetingRoomDetailsSectionEnum.Overview,
  shouldShowTitle = false,
  isSticky = true
}: IProps) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { setIsBookingModalOpen } = useContext(BookingContext);

  const activeSectionLabel =
    MEETING_ROOM_DETAILS_SECTIONS.find(section => section.id === activeSection)?.label || 'browse:details.overview';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSectionChange = (section: MeetingRoomDetailsSectionEnum) => {
    if (onSectionChange) {
      onSectionChange(section);
    }
    setIsOpen(false);
  };

  return (
    <>
      {shouldShowTitle && <p className="text-label-sm py-2.5 px-5 text-strong">Nice meeting room in Vesterbro</p>}
      <div className={`h-10 flex w-full bg-white border-b sticky top-0 z-10`}>
        <div className={`w-1/2 flex items-center px-5 relative ${isSticky ? 'border-t' : ''}`} ref={dropdownRef}>
          <div className="w-full">
            <div className="flex items-center justify-between h-full cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
              <span className="text-label-sm text-strong font-medium">{t(activeSectionLabel)}</span>
              <div className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                <ChevronDownIcon fill="#333" />
              </div>
            </div>

            {isOpen && (
              <div className="absolute left-0 w-screen bg-white shadow-search" style={{ top: '39px' }}>
                <ul className="max-h-[50vh] overflow-y-auto px-6 py-3">
                  {MEETING_ROOM_DETAILS_SECTIONS.filter(section => section.id !== activeSection).map(
                    (section, index, filteredArray) => (
                      <li key={section.id} className="cursor-pointer" onClick={() => handleSectionChange(section.id)}>
                        <p className="text-body-sm text-strong">{t(section.label)}</p>
                        {index < filteredArray.length - 1 && (
                          <div className="my-3">
                            <Separator type="horizontal" />
                          </div>
                        )}
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="w-1/2">
          <Button
            size="sm"
            fluid
            onClick={() => setIsBookingModalOpen(true)}
            className="rounded-none h-[40px]"
            label={t('browse:details.sendRequest')}
          />
        </div>
      </div>
    </>
  );
};
