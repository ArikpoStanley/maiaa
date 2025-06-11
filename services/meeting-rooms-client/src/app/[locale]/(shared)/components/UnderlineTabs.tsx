'use client';

import React, { useState, useRef, useEffect, useLayoutEffect, ReactNode, useCallback } from 'react';
import classNames from 'classnames';

const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
  </svg>
);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
  </svg>
);

export interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface UnderlineTabsProps {
  tabs: Tab[];
  defaultIndex?: number;
  onTabChange?: (index: number, tabId: string) => void;
  tabListContainerClassName?: string;
  tabListClassName?: string;
  tabButtonClassName?: string;
  activeTabButtonClassName?: string;
  inactiveTabButtonClassName?: string;
  animatedUnderlineClassName?: string;
  tabPanelClassName?: string;
  scrollButtonClassName?: string;
  scrollButtonIconSize?: string;
  activeIndex: number;
}

const SCROLL_AMOUNT = 200;

export const UnderlineTabs: React.FC<UnderlineTabsProps> = ({
  tabs,
  defaultIndex = 0,
  onTabChange,
  tabListContainerClassName = '',
  tabListClassName = '',
  tabButtonClassName = '',
  activeTabButtonClassName = '',
  inactiveTabButtonClassName = '',
  animatedUnderlineClassName = 'bg-strong',
  tabPanelClassName = '',
  scrollButtonClassName = 'p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md text-gray-600 hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed disabled:hover:text-gray-300',
  scrollButtonIconSize = 'size-4',
  activeIndex
}) => {
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    tabRefs.current = tabRefs.current.slice(0, tabs.length);
  }, [tabs.length]);

  const updateScrollabilityAndOverflow = useCallback(() => {
    if (tabListRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabListRef.current;
      const scrollThreshold = 1;

      const currentIsOverflowing = scrollWidth > clientWidth;
      if (currentIsOverflowing !== isOverflowing) {
        setIsOverflowing(currentIsOverflowing);
      }

      setCanScrollLeft(scrollLeft > scrollThreshold);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - scrollThreshold);
    }
  }, [isOverflowing]);

  useLayoutEffect(() => {
    const activeTabNode = tabRefs.current[activeIndex];
    const scrollableContainer = tabListRef.current;

    if (activeTabNode && scrollableContainer) {
      const activeTabRect = activeTabNode.getBoundingClientRect();
      const scrollableContainerRect = scrollableContainer.getBoundingClientRect();

      setUnderlineStyle({
        left: activeTabRect.left - scrollableContainerRect.left + scrollableContainer.scrollLeft,
        width: activeTabRect.width,
        opacity: 1
      });

      const parentViewportLeft = scrollableContainerRect.left;
      const parentViewportRight = scrollableContainerRect.right;
      const childViewportLeft = activeTabRect.left;
      const childViewportRight = activeTabRect.right;
      const threshold = 1;

      if (childViewportLeft < parentViewportLeft + threshold) {
        scrollableContainer.scrollLeft -= parentViewportLeft - childViewportLeft + 8 + threshold;
      } else if (childViewportRight > parentViewportRight - threshold) {
        scrollableContainer.scrollLeft += childViewportRight - parentViewportRight + 8 + threshold;
      }
    } else {
      setUnderlineStyle(prev => ({ ...prev, opacity: 0 }));
    }
  }, [activeIndex, tabs]);

  useEffect(() => {
    updateScrollabilityAndOverflow();

    const handleResize = () => setTimeout(updateScrollabilityAndOverflow, 50);
    window.addEventListener('resize', handleResize);

    const scrollableElement = tabListRef.current;
    if (scrollableElement) {
      scrollableElement.addEventListener('scroll', updateScrollabilityAndOverflow, { passive: true });
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (scrollableElement) {
        scrollableElement.removeEventListener('scroll', updateScrollabilityAndOverflow);
      }
    };
  }, [updateScrollabilityAndOverflow]);

  const handleTabClick = (index: number) => {
    // setactiveIndex(index);
    if (onTabChange) {
      onTabChange(index, tabs[index].id);
    }
  };

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabListRef.current) {
      const currentScroll = tabListRef.current.scrollLeft;
      const newScroll = direction === 'left' ? currentScroll - SCROLL_AMOUNT : currentScroll + SCROLL_AMOUNT;
      tabListRef.current.scrollTo({ left: newScroll, behavior: 'smooth' });
    }
  };

  const showLeftButtonArea = isOverflowing && canScrollLeft;
  const showRightButtonArea = isOverflowing && canScrollRight;

  return (
    <div>
      <div className={classNames('relative group/tab-list-container', tabListContainerClassName)}>
        <button
          type="button"
          onClick={() => scrollTabs('left')}
          disabled={!canScrollLeft}
          aria-label="Scroll tabs left"
          className={classNames(
            'absolute left-0 bottom-0 z-20 transition-opacity duration-200',
            scrollButtonClassName,
            {
              'opacity-100 pointer-events-auto': showLeftButtonArea, 
              'tablet:opacity-0 tablet:pointer-events-none tablet:group-hover/tab-list-container:opacity-100 tablet:group-hover/tab-list-container:pointer-events-auto tablet:focus-visible:opacity-100 tablet:focus-visible:pointer-events-auto':
                showLeftButtonArea,
              'opacity-0 pointer-events-none': !showLeftButtonArea
            }
          )}
        >
          <ChevronLeftIcon className={scrollButtonIconSize} />
        </button>

        <div
          ref={tabListRef}
          role="tablist"
          aria-orientation="horizontal"
          className={classNames(
            'flex relative overflow-x-auto whitespace-nowrap scrollbar-hide gap-6 border-b border-gray-200',
            {
              'ml-10 tablet:ml-12': showLeftButtonArea,
              'mr-10 tablet:mr-12': showRightButtonArea
            },
            tabListClassName
          )}
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={el => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={activeIndex === index}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeIndex === index ? 0 : -1}
              onClick={() => handleTabClick(index)}
              className={classNames(
                'pt-4 pb-2 pr-6 text-body-sm focus:outline-none focus:z-10 transition-colors shrink-0 border-b-2 border-transparent',
                tabButtonClassName,
                activeIndex === index
                  ? classNames('text-strong font-medium', activeTabButtonClassName)
                  : classNames('text-default hover:text-strong', inactiveTabButtonClassName)
              )}
            >
              {tab.label}
            </button>
          ))}
          <div
            className={classNames(
              'absolute bottom-0 h-0.5 transition-all duration-300 ease-in-out pointer-events-none',
              animatedUnderlineClassName
            )}
            style={underlineStyle}
            aria-hidden="true"
          />
        </div>

        <button
          type="button"
          onClick={() => scrollTabs('right')}
          disabled={!canScrollRight}
          aria-label="Scroll tabs right"
          className={classNames(
            'absolute right-0 bottom-0 z-20 transition-opacity duration-200',
            scrollButtonClassName,
            {
              'opacity-100 pointer-events-auto': showRightButtonArea, 
              'tablet:opacity-0 tablet:pointer-events-none tablet:group-hover/tab-list-container:opacity-100 tablet:group-hover/tab-list-container:pointer-events-auto tablet:focus-visible:opacity-100 tablet:focus-visible:pointer-events-auto':
                showRightButtonArea,
              'opacity-0 pointer-events-none': !showRightButtonArea
            }
          )}
        >
          <ChevronRightIcon className={scrollButtonIconSize} />
        </button>
      </div>

      <div>
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`tab-${tab.id}`}
            className={classNames(
              '',
              tabPanelClassName,
              { block: activeIndex === index },
              { hidden: activeIndex !== index }
            )}
          >
            {activeIndex === index && tab.content}
          </div>
        ))}
      </div>
    </div>
  );
};
