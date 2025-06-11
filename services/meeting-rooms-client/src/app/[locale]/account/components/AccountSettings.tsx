'use client';

import React, { useState, useMemo, useRef, useLayoutEffect, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import BasicInformationSettings from './BasicInformationSettings';
import LoginAndSecuritySettings from './LoginAndSecuritySettings';
import BillingAndPaymentSettings from './BillingAndPaymentSettings';
import NotificationsSettings from './NotificationsSettings';
import { useIsTablet } from '@/app/[locale]/(shared)/hooks/useIsTablet';

const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
  </svg>
);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
  </svg>
);

const SCROLL_AMOUNT = 200;

interface UnderlineStyle {
  opacity: number;
  left?: number;
  width?: number;
  bottom?: number;
  height?: number;
}

const AccountSettings = () => {
  const { t } = useTranslation();
  const isTablet = useIsTablet();

  const settingsMenu = useMemo(() => [
    { type: 'basic_info', title: t('account:form.basicInformation.title'), content: <BasicInformationSettings /> },
    { type: 'login_and_security', title: t('account:form.loginAndSecurity.title'), content: <LoginAndSecuritySettings /> },
    { type: 'billing_and_payments', title: t('account:form.billingAndPayments.title'), content: <BillingAndPaymentSettings /> },
    { type: 'notifications', title: t('account:form.notifications.title'), content: <NotificationsSettings /> }
  ], [t]);
  const [currentMenu, setCurrentMenu] = useState(settingsMenu[0]);

  const [underlineStyle, setUnderlineStyle] = useState<UnderlineStyle>({ opacity: 0 });
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const activeIndex = useMemo(() => settingsMenu.findIndex(s => s.type === currentMenu.type), [settingsMenu, currentMenu]);
  
  useEffect(() => { tabRefs.current = tabRefs.current.slice(0, settingsMenu.length); }, [settingsMenu.length]);
  
  const updateScrollabilityAndOverflow = useCallback(() => {
    if (tabListRef.current && !isTablet) {
      const { scrollLeft, scrollWidth, clientWidth } = tabListRef.current;
      setIsOverflowing(scrollWidth > clientWidth);
      setCanScrollLeft(scrollLeft > 1);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    } else {
      setIsOverflowing(false);
    }
  }, [isTablet]);

  useLayoutEffect(() => {
    const activeTabNode = tabRefs.current[activeIndex];
    if (activeTabNode && !isTablet) {
      setUnderlineStyle({
        left: activeTabNode.offsetLeft,
        width: activeTabNode.offsetWidth,
        bottom: -2,
        height: 2,
        opacity: 1,
      });
    } else {
      setUnderlineStyle({ opacity: 0 });
    }
  }, [activeIndex, isTablet, settingsMenu]);

  useEffect(() => {
    updateScrollabilityAndOverflow();
    window.addEventListener('resize', updateScrollabilityAndOverflow);
    const scrollableElement = tabListRef.current;
    if (scrollableElement) {
      scrollableElement.addEventListener('scroll', updateScrollabilityAndOverflow, { passive: true });
    }
    return () => {
      window.removeEventListener('resize', updateScrollabilityAndOverflow);
      if (scrollableElement) {
        scrollableElement.removeEventListener('scroll', updateScrollabilityAndOverflow);
      }
    };
  }, [updateScrollabilityAndOverflow]);

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabListRef.current) {
      const newScroll = tabListRef.current.scrollLeft + (direction === 'left' ? -SCROLL_AMOUNT : SCROLL_AMOUNT);
      tabListRef.current.scrollTo({ left: newScroll, behavior: 'smooth' });
    }
  };
  
  const showScrollButtons = isOverflowing && !isTablet;

  return (
    <div className="flex gap-6 flex-col tablet:flex-row justify-between items-start">
      {/* --- MENU SECTION --- */}
      <div className="relative tablet:w-[272px] shrink-0 w-full group">
        
        {showScrollButtons && (
          <>
            <button type="button" onClick={() => scrollTabs('left')} disabled={!canScrollLeft} aria-label="Scroll left"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-white/90 shadow-md transition-opacity disabled:opacity-0">
              <ChevronLeftIcon className="size-5 text-gray-700" />
            </button>
            <button type="button" onClick={() => scrollTabs('right')} disabled={!canScrollRight} aria-label="Scroll right"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-white/90 shadow-md transition-opacity disabled:opacity-0">
              <ChevronRightIcon className="size-5 text-gray-700" />
            </button>
          </>
        )}


        <div
          ref={tabListRef}
          className={classNames(
            'relative flex tablet:flex-col scrollbar-hide overflow-x-auto gap-6',
            'border-b-2 tablet:border-b-0 border-gray-200'
          )}
        >
          {settingsMenu.map((setting, index) => (
            <div
              key={setting.type}
              ref={el => { tabRefs.current[index] = el; }}
              className={classNames(
                'shrink-0 text-strong cursor-pointer pb-2 pt-2 tablet:py-0 tablet:pr-4',
                {
                  'text-body-md tablet:text-body-xl font-medium tablet:font-semibold': currentMenu.type === setting.type,
                  'text-body-md': currentMenu.type !== setting.type
                }
              )}
              onClick={() => setCurrentMenu(setting)}
            >
              {setting.title}
            </div>
          ))}
          
          {!isTablet && (
             <div
                className="absolute bg-strong transition-all duration-300 ease-in-out"
                style={underlineStyle}
              />
          )}
        </div>
      </div>

      <div className='flex-1 w-full'>{currentMenu.content}</div>
    </div>
  );
};

export default AccountSettings;