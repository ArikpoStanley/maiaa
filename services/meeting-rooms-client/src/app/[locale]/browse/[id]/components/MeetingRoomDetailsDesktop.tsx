import { useTranslation } from 'react-i18next';
import { HeaderDark } from '@/app/[locale]/(shared)/components/DarkHeader';
import { TextWithHeadline } from '@/app/[locale]/browse/[id]/components/TextWithHeadline';
import { PricingText } from '@/app/[locale]/browse/[id]/components/PricingText';
import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';
import { DescriptionWithHeadline } from './DescriptionWithHeadline';
import {
  ADD_ONS_DESKTOP,
  DESCRIPTIONS,
  MOCK_FOOD_AND_BARS,
  MOCK_PLACES_OF_INTEREST,
  MOCK_TRANSPORTATION,
  SUBTITLE
} from '@/app/[locale]/browse/[id]/components/mocks/mocks';
import { DesktopSection } from '@/app/[locale]/browse/[id]/components/DesktopSection';
import { YourHost } from '@/app/[locale]/browse/[id]/components/YourHost';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { PointsOfInterest } from '@/app/[locale]/browse/[id]/components/PointsOfInterest';
import { CancellationPolicy } from '@/app/[locale]/browse/[id]/components/CancellationPolicy';
import { CancellationPoliciesEnum } from '@/app/[locale]/browse/enums/cancellation-policies.enum';
import { Availability } from '@/app/[locale]/browse/[id]/components/Availability';
import { OtherSpaces } from '@/app/[locale]/browse/[id]/components/OtherSpaces';
import { Experiences } from '@/app/[locale]/browse/[id]/components/Experiences';
import { AddOns } from '@/app/[locale]/browse/[id]/components/AddOns';

export const MeetingRoomDetailsDesktop = () => {
  const { t } = useTranslation();
  return (
    <div>
      <div className="sticky top-0 z-50">
        <HeaderDark />
      </div>
      <img src="/images/background.webp" alt="map" className="w-full h-[720px]" />
      <div className="pt-12 px-16 max-w-screen-desktop mx-auto">
        <p className="text-strong text-display-sm">Nice meeting room in Vesterbro</p>
        <p className="text-body-md text-default mt-2">Vesterbro, Copenhagen</p>
      </div>

      <div className="mt-12 px-16 grid grid-cols-4 gap-6 max-w-screen-desktop mx-auto text-strong">
        <div className="col-span-1">
          <div className="mb-6">
            <TextWithHeadline text="128 m2" headline={t('browse:details.size')} />
          </div>
          <div className="mb-6">
            <TextWithHeadline text="28" headline={t('browse:details.capacity')} />
          </div>
          <div>
            <TextWithHeadline text="Vibrant and lively, Bohemian, Charming" headline={t('browse:details.style')} />
          </div>
        </div>
        <div className="pl-6 col-span-1 border-l border-nebula-100">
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
        <div className="col-span-2 pl-8 border-l border-nebula-100">
          <p className="text-[28px] text-strong font-light">
            This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient
            sound.
          </p>
        </div>
      </div>
      <img className="w-full h-[685px] my-[112px]" src="/images/mocks/details-page-img-1.png" alt="img1" />

      <div className="px-16 max-w-screen-desktop mx-auto">
        <div className="grid grid-cols-8 items-center mb-[112px]">
          <div className="col-span-5 pt-12 pr-12">
            <div className="w-[80%]">
              <DescriptionWithHeadline
                headline={'Long description 1'}
                subtitle={SUBTITLE}
                descriptions={DESCRIPTIONS}
              />
            </div>

            <img className="h-[833px] w-full" src="/images/mocks/details-page-img-2.png" alt="img2" />
          </div>

          <div className="h-full col-span-3 border-l border-nebula-100 pl-12">
            <img className="h-[600px] w-full mb-16" src="/images/mocks/details-page-img-3.png" alt="img3" />
            <DescriptionWithHeadline headline={'Long description 2'} subtitle={SUBTITLE} descriptions={DESCRIPTIONS} />
          </div>
        </div>

        <DesktopSection
          title={t('browse:details.amenities')}
          content={
            <>
              <TextWithHeadline
                text={
                  'Audio equipment, Flip chart, Printer, Projector, Smart board, Video equipment, Whiteboard, Wi-Fi'
                }
                headline={t('browse:details.equipmentAndTechnology')}
              />
              <div className="my-8">
                <TextWithHeadline
                  text={'Easy to park, Free parking, Close to public transportation'}
                  headline={t('browse:details.accessibilityAndConvenience')}
                />
              </div>
              <TextWithHeadline
                text={'ISO 2021:2024 certified, Green Key certified'}
                headline={t('browse:details.certifications')}
              />
            </>
          }
        />

        <div className="my-[112px]">
          <DesktopSection
            title={t('browse:details.venueOfferings')}
            content={
              <>
                <div className="mb-8">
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
              </>
            }
          />
        </div>
      </div>

      <YourHost />
      <div className="px-16 max-w-screen-desktop mx-auto">
        <div className="my-[112px]">
          <DesktopSection
            title={t('browse:details.experiences')}
            subtitle={t('browse:details.experiencesDescription')}
            content={<Experiences />}
          />
        </div>

        <DesktopSection
          title={t('browse:details.addOns')}
          subtitle={t('browse:details.addOnsDescription')}
          content={<AddOns addOns={ADD_ONS_DESKTOP} />}
        />

        <div className="my-[112px]">
          <Separator type={'horizontal'} />
        </div>

        <p className="text-display-lg font-medium text-strong">{t('browse:details.location')}</p>

        <div className="grid grid-cols-3 gap-12 w-full my-8">
          <div>
            <p className="text-display-xs font-medium text-strong mb-8">{t('browse:details.placesOfInterest')}</p>
            <PointsOfInterest elements={MOCK_PLACES_OF_INTEREST} />
          </div>
          <div>
            <p className="text-display-xs font-medium text-strong mb-8">{t('browse:details.foodAndBars')}</p>
            <PointsOfInterest elements={MOCK_FOOD_AND_BARS} />
          </div>
          <div>
            <p className="text-display-xs font-medium text-strong mb-8">{t('browse:details.transportation')}</p>
            <PointsOfInterest elements={MOCK_TRANSPORTATION} />
          </div>
        </div>

        <div className="relative">
          <img src="/images/mocks/map-desktop.png" alt="map" className="h-[680px] w-full" />
          <div className="absolute right-8 top-8 p-6 bg-white w-[317px]">
            <Availability />
          </div>
        </div>

        <div className="my-[112px]">
          <Separator type={'horizontal'} />
        </div>

        <p className="text-display-lg font-medium mb-8 text-strong">{t('browse:details.cancellationPolicy')}</p>

        <div className="w-[50%]">
          <CancellationPolicy cancellationPolicy={CancellationPoliciesEnum.Strict} />
        </div>

        <p className="text-display-lg font-medium mb-8 text-strong">{t('browse:details.otherSpacesByThisHost')}</p>

        {/*<OtherSpaces />*/}

        <div className="mt-[112px]">
          <Separator type={'horizontal'} />
        </div>

        <div className="border border-dashed my-8 h-[220px] flex items-center justify-center">FOOTER (MILESTONE 5)</div>
      </div>
    </div>
  );
};
