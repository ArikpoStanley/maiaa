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
import { useState } from 'react';
import { Gallery } from './Gallery';

export const MeetingRoomDetailsMobile = () => {
  const { t } = useTranslation();
  const [isMainImageHovered, setIsMainImageHovered] = useState<boolean>(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);

  return (
    <div>
      <div className="sticky top-0 z-50">
        <HeaderDark />
      </div>
      <div
        className="relative"
        onMouseEnter={() => setIsMainImageHovered(true)}
        onMouseLeave={() => setIsMainImageHovered(false)}
      >
        <Gallery isOpen={isGalleryOpen} close={() => setIsGalleryOpen(false)} images={GALLERY_IMAGES} />
        <img src="/images/background.webp" alt="map" className="w-full h-[268px]" />
        <IconButton
          className={`absolute hover:!bg-nebula-950 bg-opacity-40 hover:!bg-opacity-60 active:bg-[rgba(46,46,61,0.6)] active:!bg-opacity-60 right-[159px] bottom-4 transition-all duration-300 ease-out backdrop-blur-[2.5px] ${
            isMainImageHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          icon={<HeartIcon />}
          fill="white"
          size="lg"
          onClick={() => {}}
          buttonType="primary"
        />
        <Button
          className={`absolute hover:!bg-nebula-950 hover:!bg-opacity-60 active:bg-[rgba(46,46,61,0.6)] active:!bg-opacity-60 right-5 bottom-4 transition-all duration-300 ease-out backdrop-blur-[2.5px] ${
            isMainImageHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          size="lg"
          onClick={() => setIsGalleryOpen(true)}
          buttonType="tertiary"
          label={t('browse:details.viewImages')}
        />
      </div>
      <div className="px-5 pt-5">
        <p className="text-[24px] leading-[28px] text-strong">Nice meeting room in Vesterbro</p>
        <p className="text-body-sm text-default mt-2">Vesterbro, Copenhagen</p>

        <p className="text-[24px] text-strong font-light mt-6">
          This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient
          sound.
        </p>
        <div className="my-6">
          <Separator type="horizontal" />
        </div>
        <div className="mb-6">
          <TextWithHeadline text="128 m2" headline={t('browse:details.size')} />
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
      <img className="w-full h-[268px] mt-12" src="/images/mocks/details-page-img-1.png" alt="img1" />

      <div className="my-12 px-5">
        <Separator type="horizontal" />
      </div>
      <img className="my-12" src="/images/mocks/details-page-img-2.png" alt="img2" />
      <div className="px-5 ">
        <DescriptionWithHeadline headline={DETAILS_TITLE_1} subtitle={SUBTITLE_1} description={DESCRIPTION_1} />
        <div className="my-12">
          <Separator type="horizontal" />
        </div>
        <DescriptionWithHeadline headline={DETAILS_TITLE_2} subtitle={SUBTITLE_2} description={DESCRIPTION_2} />
      </div>
      <img className="mt-12" src="/images/mocks/details-page-img-3.png" alt="img3" />
      <div className="px-5">
        <div className="my-12">
          <Separator type="horizontal" />
        </div>
        <p className="text-display-sm font-medium mb-8">{t('browse:details.amenities')}</p>
        <TextWithHeadline
          text={'Audio equipment, Flip chart, Printer, Projector, Smart board, Video equipment, Whiteboard, Wi-Fi'}
          headline={t('browse:details.equipmentAndTechnology')}
        />
        <div className="my-8">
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
      </div>
      <div className="mt-12">
        <YourHost />
      </div>
      <div className="px-5 mt-12">
        <p className="text-display-sm font-medium text-strong">{t('browse:details.experiences')}</p>
        <p className="text-body-md mt-2 text-default mb-6">{t('browse:details.experiencesDescription')}</p>
        <Experiences experiences={EXPERIENCES} />

        <div className="mt-12">
          <p className="text-display-sm font-medium text-strong">{t('browse:details.addOns')}</p>
          <p className="text-body-md mt-2 text-default mb-6">{t('browse:details.addOnsDescription')}</p>
          <AddOns addOns={ADD_ONS_MOBILE} />
        </div>

        <div className="my-12">
          <Separator type="horizontal" />
        </div>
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

        <OtherSpaces />
      </div>
      <div className="border bg-dawn-200 h-[400px] mb-8 flex items-center justify-center">FOOTER (MILESTONE 5)</div>

      <Button className="sticky bottom-4 mx-4 w-[calc(100%-2rem)]" label={t('browse:details.sendRequest')} />
    </div>
  );
};
