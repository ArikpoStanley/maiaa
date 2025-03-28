import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { OTHER_SPACES_BY_THIS_HOST } from '@/app/[locale]/browse/[id]/components/mocks';
import { MeetingRoomCard } from '@/app/[locale]/browse/components/MeetingRoomCard';
import { useState, useRef } from 'react';
import { OTHER_SPACES_CARD_WIDTH } from '../constants/meeting-room-details-sections';
import { OTHER_SPACES_GAP } from '../constants/meeting-room-details-sections';
import { OTHER_SPACES_VISIBLE_CARDS } from '../constants/meeting-room-details-sections';
import { ShowMore } from '../../components/ShowMore';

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
    <ShowMore
      elements={OTHER_SPACES_BY_THIS_HOST.map(space => (
        <div key={space.id} className="mb-8">
          <MeetingRoomCard meetingRoom={space} />
        </div>
      ))}
      showAllText="browse:details.showAllSpaces"
      showLessText="browse:details.showLessSpaces"
      numOfElementsToShow={3}
    />
  );
};

const OtherSpacesDesktop = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!containerRef.current) return;
    const offset = OTHER_SPACES_CARD_WIDTH + OTHER_SPACES_GAP;
    let newScrollPosition = scrollPosition + (direction === 'right' ? offset : -offset);
    newScrollPosition = Math.max(
      0,
      Math.min(
        newScrollPosition,
        (OTHER_SPACES_BY_THIS_HOST.length - OTHER_SPACES_VISIBLE_CARDS) * (OTHER_SPACES_CARD_WIDTH + OTHER_SPACES_GAP)
      )
    );

    setScrollPosition(newScrollPosition);
    containerRef.current.scrollTo({ left: newScrollPosition, behavior: 'smooth' });
  };

  return (
    <div className="relative w-full">
      {scrollPosition > 0 && (
        <div className="absolute left-0 top-1/3 z-10">
          <IconButton icon={<ChevronLeftIcon />} fill="white" buttonType="opacity" onClick={() => scroll('left')} />
        </div>
      )}

      <div ref={containerRef} className="flex gap-12 overflow-x-auto scrollbar-hide">
        {OTHER_SPACES_BY_THIS_HOST.map(space => (
          <div className="w-[400px] shrink-0" key={space.id}>
            <MeetingRoomCard meetingRoom={space} disableArrows={true} />
          </div>
        ))}
      </div>
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {scrollPosition <
        (OTHER_SPACES_BY_THIS_HOST.length - OTHER_SPACES_VISIBLE_CARDS) *
          (OTHER_SPACES_CARD_WIDTH + OTHER_SPACES_GAP) && (
        <div className="absolute right-0 top-1/3 z-10">
          <IconButton icon={<ChevronRightIcon />} fill="white" buttonType="opacity" onClick={() => scroll('right')} />
        </div>
      )}
    </div>
  );
};
