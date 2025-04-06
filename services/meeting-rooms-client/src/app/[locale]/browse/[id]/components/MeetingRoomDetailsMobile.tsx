import { useTranslation } from 'react-i18next';
import { HeaderDark } from '@/app/[locale]/(shared)/components/DarkHeader';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { TextWithHeadline } from '@/app/[locale]/browse/[id]/components/TextWithHeadline';
import { PricingText } from '@/app/[locale]/browse/[id]/components/PricingText';
import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';
import { DescriptionWithHeadline } from '@/app/[locale]/browse/[id]/components/DescriptionWithHeadline';
import {
  ADD_ONS_MOBILE,
  MOCK_FOOD_AND_BARS,
  MOCK_PLACES_OF_INTEREST,
  MOCK_TRANSPORTATION,
  WEEKLY_SCHEDULE,
  GALLERY_IMAGES,
  EXPERIENCES,
  DESCRIPTION_1,
  SUBTITLE_1,
  DETAILS_TITLE_1,
  SUBTITLE_2,
  DETAILS_TITLE_2,
  DESCRIPTION_2
} from '@/app/[locale]/browse/[id]/components/mocks';
import { YourHost } from '@/app/[locale]/browse/[id]/components/YourHost';
import { Experiences } from '@/app/[locale]/browse/[id]/components/Experiences';
import { AddOns } from '@/app/[locale]/browse/[id]/components/AddOns';
import { Availability } from '@/app/[locale]/browse/[id]/components/Availability';
import { PointsOfInterest } from '@/app/[locale]/browse/[id]/components/PointsOfInterest';
import { CancellationPolicy } from '@/app/[locale]/browse/[id]/components/CancellationPolicy';
import { CancellationPoliciesEnum } from '@/app/[locale]/browse/enums/cancellation-policies.enum';
import { OtherSpaces } from '@/app/[locale]/browse/[id]/components/OtherSpaces';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { HeartIcon } from '@/app/[locale]/(shared)/icons/HeartIcon';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { RefObject, useEffect, useRef, useState } from 'react';
import { Gallery } from './Gallery';
import { SubheaderMobile } from './SubheaderMobile';
import { MeetingRoomDetailsSectionEnum } from '@/app/[locale]/browse/[id]/enums/meeting-room-details-section.enum';

export const MeetingRoomDetailsMobile = () => {
  const { t } = useTranslation();
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);

  const [isTitleVisible, setIsTitleVisible] = useState<boolean>(true);
  const [isHeroImageVisible, setIsHeroImageVisible] = useState<boolean>(true);

  const [activeSection, setActiveSection] = useState<MeetingRoomDetailsSectionEnum>(
    MeetingRoomDetailsSectionEnum.Overview
  );

  const heroImageRef = useRef<HTMLImageElement>(null);
  const titleElementRef = useRef<HTMLDivElement>(null);

  // Section refs - similar to desktop version
  const overviewSectionRef = useRef<HTMLElement | null>(null);
  const detailsSectionRef = useRef<HTMLElement | null>(null);
  const amenitiesSectionRef = useRef<HTMLElement | null>(null);
  const yourHostSectionRef = useRef<HTMLElement | null>(null);
  const addOnsSectionRef = useRef<HTMLElement | null>(null);
  const locationAndHoursSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (titleElementRef.current) {
      const handleScroll = () => {
        if (titleElementRef.current) {
          const headerHeight = !isTitleVisible ? 140 : 96;

          const titleRect = titleElementRef.current.getBoundingClientRect();
          const visiblePixels = titleRect.bottom - headerHeight;

          const newTitleVisible = visiblePixels > 0;
          if (newTitleVisible !== isTitleVisible) {
            setIsTitleVisible(newTitleVisible);
          }
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });

      handleScroll();

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [titleElementRef, isTitleVisible]);

  useEffect(() => {
    if (heroImageRef.current) {
      const headerHeight = 56;

      const handleScroll = () => {
        if (heroImageRef.current) {
          const heroRect = heroImageRef.current.getBoundingClientRect();

          const visiblePixels = heroRect.bottom - headerHeight;

          setIsHeroImageVisible(visiblePixels > 0);
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });

      handleScroll();

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [heroImageRef]);

  useEffect(() => {
    const options = {
      threshold: 0.1,
      rootMargin: '-140px 0px 0px 0px'
    };

    const observerCallback: IntersectionObserverCallback = entries => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id as MeetingRoomDetailsSectionEnum);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, options);

    setTimeout(() => {
      const elements = [
        overviewSectionRef.current,
        detailsSectionRef.current,
        amenitiesSectionRef.current,
        yourHostSectionRef.current,
        addOnsSectionRef.current,
        locationAndHoursSectionRef.current
      ];

      elements.forEach(el => {
        if (el) {
          observer.observe(el);
        }
      });
    }, 500);

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleSectionChange = (section: MeetingRoomDetailsSectionEnum) => {
    setActiveSection(section);

    const sectionRefs: { [key in MeetingRoomDetailsSectionEnum]?: RefObject<HTMLElement | null> } = {
      [MeetingRoomDetailsSectionEnum.Overview]: overviewSectionRef,
      [MeetingRoomDetailsSectionEnum.Details]: detailsSectionRef,
      [MeetingRoomDetailsSectionEnum.Amenities]: amenitiesSectionRef,
      [MeetingRoomDetailsSectionEnum.YourHost]: yourHostSectionRef,
      [MeetingRoomDetailsSectionEnum.AddOns]: addOnsSectionRef,
      [MeetingRoomDetailsSectionEnum.LocationAndHours]: locationAndHoursSectionRef
    };

    const targetRef = sectionRefs[section];
    if (!targetRef || !targetRef.current) return;

    let offset = !isTitleVisible ? 136 : 96;

    const sectionsWithMoreOffset = [
      MeetingRoomDetailsSectionEnum.Amenities,
      MeetingRoomDetailsSectionEnum.AddOns,
      MeetingRoomDetailsSectionEnum.LocationAndHours
    ];

    if (sectionsWithMoreOffset.includes(section)) {
      offset += 20;
    }

    const targetPosition = targetRef.current.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: targetPosition - offset,
      behavior: 'smooth'
    });
  };

  return (
    <div>
      <div className="sticky top-0 z-50">
        <HeaderDark />
      </div>

      <div className="relative" ref={heroImageRef}>
        <Gallery isOpen={isGalleryOpen} close={() => setIsGalleryOpen(false)} images={GALLERY_IMAGES} />
        <img src="/images/background.webp" alt="map" className="w-full h-[268px]" />
        <IconButton
          className="absolute right-[146px] px-2 bottom-4 border-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-nebula-400"
          icon={<HeartIcon />}
          fill="white"
          size="lg"
          onClick={() => {}}
          buttonType="stroke"
        />
        <Button
          className="absolute right-5 bottom-4 border-none pl-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-nebula-400"
          size="lg"
          onClick={() => setIsGalleryOpen(true)}
          buttonType="stroke"
          label={t('browse:details.viewImages')}
        />
      </div>

      <div className="bg-white sticky z-40" style={{ top: !isHeroImageVisible ? '56px' : 'auto' }}>
        <SubheaderMobile
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
          shouldShowTitle={!isTitleVisible}
          isSticky={!isHeroImageVisible}
        />
      </div>

      <section id={MeetingRoomDetailsSectionEnum.Overview} ref={overviewSectionRef}>
        <div className="px-5 pt-5">
          <p ref={titleElementRef} className="text-[24px] leading-[28px] text-strong">
            Nice meeting room in Vesterbro
          </p>
          <p className="text-body-sm text-default mt-2">Vesterbro, Copenhagen</p>

          <p className="text-[20px] text-strong font-light mt-6">
            This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient
            sound.
          </p>
          <div className="my-6">
            <Separator type="horizontal" />
          </div>
          <div className="mb-6">
            <TextWithHeadline text="128 m²" headline={t('browse:details.size')} />
          </div>
          <div className="mb-6">
            <TextWithHeadline text="28" headline={t('browse:details.capacity')} />
          </div>
          <div className="mb-6">
            <TextWithHeadline text="Vibrant and lively, Bohemian, Charming" headline={t('browse:details.style')} />
          </div>
          <div className="mb-6">
            <Separator type="horizontal" />
          </div>
          <div className="mb-6">
            <TextWithHeadline text="per person" headline={t('browse:details.pricing')} />
          </div>
          <div className="mb-6">
            <PricingText
              price={'2.000'}
              minimumCharge="6.000"
              currency={'DKK'}
              hours={'4'}
              type={VenueLengthEnum.HalfDay}
            />
          </div>
          <PricingText
            price={'5.000'}
            minimumCharge="15.000"
            currency={'DKK'}
            hours={'8'}
            type={VenueLengthEnum.FullDay}
          />
        </div>
      </section>

      <img className="w-full h-[268px] mt-12" src="/images/mocks/details-page-img-1.png" alt="img1" />

      <div className="my-12 px-5">
        <Separator type="horizontal" />
      </div>
      <section id={MeetingRoomDetailsSectionEnum.Details} ref={detailsSectionRef}>
        <img className="my-12" src="/images/mocks/details-page-img-2.png" alt="img2" />

        <div className="px-5 ">
          <DescriptionWithHeadline headline={DETAILS_TITLE_1} subtitle={SUBTITLE_1} description={DESCRIPTION_1} />
          <div className="my-12">
            <Separator type="horizontal" />
          </div>
          <DescriptionWithHeadline headline={DETAILS_TITLE_2} subtitle={SUBTITLE_2} description={DESCRIPTION_2} />
        </div>
      </section>

      <img className="mt-12" src="/images/mocks/details-page-img-3.png" alt="img3" />
      <div className="px-5">
        <div className="my-12">
          <Separator type="horizontal" />
        </div>
        <section id={MeetingRoomDetailsSectionEnum.Amenities} ref={amenitiesSectionRef}>
          <p className="text-display-sm font-medium mb-8">{t('browse:details.amenities')}</p>
          <TextWithHeadline
            text={'Audio equipment, Flip chart, Printer, Projector, Smart board, Video equipment, Whiteboard, Wi-Fi'}
            headline={t('browse:details.equipmentAndTechnology')}
          />
          <div className="my-8">
            <TextWithHeadline
              text={'Breakout space, Coffee and tea, Note-taking material'}
              headline={t('browse:details.comfortAndEssentials')}
            />
          </div>
          <div className="mb-8">
            <TextWithHeadline
              text={'Easy to park, Free parking, Close to public transportation'}
              headline={t('browse:details.accessibilityAndConvenience')}
            />
          </div>
          <div>
            <TextWithHeadline
              text={'ISO 2021:2024 certified, Green Key certified'}
              headline={t('browse:details.certifications')}
            />
          </div>
          <p className="text-display-sm font-medium mt-12">{t('browse:details.venueOfferings')}</p>
          <div className="my-8">
            <TextWithHeadline
              text={'Barista, Catering available, Onsite chef'}
              headline={t('browse:details.culinaryServices')}
            />
          </div>
          <div>
            <TextWithHeadline
              text={'Beer tasting, Wine tasting, Guided tours'}
              headline={t('browse:details.experiences')}
            />
          </div>
        </section>
      </div>

      <section id={MeetingRoomDetailsSectionEnum.YourHost} ref={yourHostSectionRef}>
        <div className="mt-12">
          <YourHost />
        </div>
      </section>

      <section id={MeetingRoomDetailsSectionEnum.AddOns} ref={addOnsSectionRef} className="min-h-[300px]">
        <div className="px-5 mt-12">
          <p className="text-display-sm font-medium text-strong mb-8">{t('browse:details.experiences')}</p>
          <Experiences experiences={EXPERIENCES} />

          <div className="mt-12">
            <p className="text-display-sm font-medium text-strong mb-8">{t('browse:details.addOns')}</p>
            <AddOns addOns={ADD_ONS_MOBILE} />
          </div>
        </div>
      </section>

      <div className="px-5">
        <div className="my-12">
          <Separator type="horizontal" />
        </div>
        <section id={MeetingRoomDetailsSectionEnum.LocationAndHours} ref={locationAndHoursSectionRef}>
          <Availability weeklySchedule={WEEKLY_SCHEDULE} />
          <div className="my-12">
            <Separator type="horizontal" />
          </div>

          <p className="text-display-sm font-medium text-strong">{t('browse:details.location')}</p>

          <img src="/images/mocks/details-page-img-map.png" alt="map" className="my-8" />

          <p className="text-display-xs font-medium text-strong mb-8">{t('browse:details.placesOfInterest')}</p>
          <PointsOfInterest elements={MOCK_PLACES_OF_INTEREST} />
          <p className="text-display-xs font-medium text-strong mb-8 mt-12">{t('browse:details.foodAndBars')}</p>
          <PointsOfInterest elements={MOCK_FOOD_AND_BARS} />
          <p className="text-display-xs font-medium text-strong mb-8 mt-12">{t('browse:details.transportation')}</p>
          <PointsOfInterest elements={MOCK_TRANSPORTATION} />
          <div className="my-12">
            <Separator type="horizontal" />
          </div>
          <p className="text-display-sm font-medium text-strong mb-8">{t('browse:details.cancellationPolicy')}</p>

          <CancellationPolicy cancellationPolicy={CancellationPoliciesEnum.Strict} />

          <p className="text-display-sm font-medium text-strong mt-12 mb-8">
            {t('browse:details.otherSpacesByThisHost')}
          </p>
        </section>

        <OtherSpaces />
      </div>
      <div className="border bg-dawn-200 h-[400px] mt-6 flex items-center justify-center">FOOTER (MILESTONE 5)</div>
    </div>
  );
};
