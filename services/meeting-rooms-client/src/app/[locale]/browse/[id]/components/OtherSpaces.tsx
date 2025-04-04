import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { OTHER_SPACES_BY_THIS_HOST } from '@/app/[locale]/browse/[id]/components/mocks';
import { MeetingRoomCard } from '@/app/[locale]/browse/components/MeetingRoomCard';
import { useState, useRef, useEffect, useCallback, useMemo, memo } from 'react';
import { OTHER_SPACES_CARD_WIDTH } from '../constants/meeting-room-details-sections';
import { OTHER_SPACES_GAP } from '../constants/meeting-room-details-sections';
import { OTHER_SPACES_VISIBLE_CARDS } from '../constants/meeting-room-details-sections';
import { ShowMore } from '../../components/ShowMore';
import { useTranslation } from 'react-i18next';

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

// Memoize the MeetingRoomCard to prevent unnecessary re-renders
const MemoizedMeetingRoomCard = memo(({ meetingRoom, disableArrows }: { meetingRoom: any; disableArrows: boolean }) => (
  <MeetingRoomCard meetingRoom={meetingRoom} disableArrows={disableArrows} />
));

// Custom debounce function
const debounce = (fn: Function, ms = 100) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return function (this: any, ...args: any[]) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), ms);
  };
};

const OtherSpacesDesktop = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [visibleCardIndexes, setVisibleCardIndexes] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  // Use a ref to store the handler functions to avoid recreating them on render
  const handlerRefs = useRef({
    wheelHandler: null as ((e: WheelEvent) => void) | null,
    touchStartHandler: null as ((e: TouchEvent) => void) | null,
    touchMoveHandler: null as ((e: TouchEvent) => void) | null,
    scrollHandler: null as (() => void) | null
  });

  // Memoize the scroll function to prevent recreating it on each render
  const scroll = useCallback(
    (direction: 'left' | 'right') => {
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
    },
    [scrollPosition]
  );

  // Update visible cards calculation - with debounce to reduce updates
  useEffect(() => {
    const updateVisibleCards = () => {
      if (!containerRef.current) return;

      const containerLeft = containerRef.current.getBoundingClientRect().left;
      const containerRight = containerRef.current.getBoundingClientRect().right;
      const fullyVisibleIndexes: number[] = [];
      const cardElements = containerRef.current.querySelectorAll('.card-container');

      cardElements.forEach((cardElement, index) => {
        const cardRect = cardElement.getBoundingClientRect();
        const isFullyVisible = cardRect.left >= containerLeft && cardRect.right <= containerRight;

        if (isFullyVisible) {
          fullyVisibleIndexes.push(index);
        }
      });

      // Only update state if the visible indexes actually changed
      if (JSON.stringify(fullyVisibleIndexes) !== JSON.stringify(visibleCardIndexes)) {
        setVisibleCardIndexes(fullyVisibleIndexes);
      }
    };

    // Create a debounced version of the function
    const debouncedUpdateVisibleCards = debounce(updateVisibleCards, 50);

    // Store in the ref
    handlerRefs.current.scrollHandler = debouncedUpdateVisibleCards;

    // Calculate initial visible cards
    updateVisibleCards();

    if (containerRef.current) {
      containerRef.current.addEventListener('scroll', debouncedUpdateVisibleCards);
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener('scroll', debouncedUpdateVisibleCards);
      }
    };
  }, [visibleCardIndexes]);

  // Prevent horizontal wheel scrolling
  useEffect(() => {
    const preventHorizontalScrolling = (e: WheelEvent) => {
      if (containerRef.current && containerRef.current.contains(e.target as Node)) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
        }
      }
    };

    handlerRefs.current.wheelHandler = preventHorizontalScrolling;
    window.addEventListener('wheel', preventHorizontalScrolling, { passive: false });

    return () => {
      if (handlerRefs.current.wheelHandler) {
        window.removeEventListener('wheel', handlerRefs.current.wheelHandler);
      }
    };
  }, []);

  // Prevent horizontal touch scrolling
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let startX = 0;
    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!startX && !startY) return;

      const deltaX = Math.abs(e.touches[0].clientX - startX);
      const deltaY = Math.abs(e.touches[0].clientY - startY);

      if (deltaX > deltaY) {
        e.preventDefault();
      }
    };

    handlerRefs.current.touchStartHandler = handleTouchStart;
    handlerRefs.current.touchMoveHandler = handleTouchMove;

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      if (handlerRefs.current.touchStartHandler) {
        container.removeEventListener('touchstart', handlerRefs.current.touchStartHandler);
      }
      if (handlerRefs.current.touchMoveHandler) {
        container.removeEventListener('touchmove', handlerRefs.current.touchMoveHandler);
      }
    };
  }, []);

  const isLeftArrowDisabled = scrollPosition === 0;
  const isRightArrowDisabled = useMemo(() => {
    return (
      scrollPosition >=
      (OTHER_SPACES_BY_THIS_HOST.length - OTHER_SPACES_VISIBLE_CARDS) * (OTHER_SPACES_CARD_WIDTH + OTHER_SPACES_GAP)
    );
  }, [scrollPosition]);

  return (
    <div className="mt-28">
      <div className="flex items-center justify-between mb-8">
        <p className="text-display-lg font-medium text-strong">{t('browse:details.otherSpacesByThisHost')}</p>
        <div className="flex items-center gap-10">
          <IconButton
            disabled={isLeftArrowDisabled}
            icon={<ChevronLeftIcon />}
            fill="white"
            size="lg"
            onClick={() => scroll('left')}
          />
          <IconButton
            disabled={isRightArrowDisabled}
            icon={<ChevronRightIcon />}
            fill="white"
            size="lg"
            onClick={() => scroll('right')}
          />
        </div>
      </div>

      <div className="relative w-full">
        <div ref={containerRef} className="flex gap-12 overflow-x-hidden scrollbar-hide">
          {OTHER_SPACES_BY_THIS_HOST.map((space, index) => (
            <div className="w-[400px] shrink-0 card-container" key={space.id}>
              <MemoizedMeetingRoomCard meetingRoom={space} disableArrows={!visibleCardIndexes.includes(index)} />
            </div>
          ))}
        </div>
        <style jsx>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }

          .scrollbar-hide {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
        `}</style>
      </div>
    </div>
  );
};
