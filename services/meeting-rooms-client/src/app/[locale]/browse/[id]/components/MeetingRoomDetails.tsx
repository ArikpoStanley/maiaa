'use client';

import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { TextWithHeadline } from '@/app/[locale]/browse/[id]/components/TextWithHeadline';
import { PricingText } from '@/app/[locale]/browse/[id]/components/PricingText';
import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';
import { useTranslation } from 'react-i18next';
import { DescriptionWithHeadline } from '@/app/[locale]/browse/[id]/components/DescriptionWithHeadline';
import { YourHost } from '@/app/[locale]/browse/[id]/components/YourHost';
import { DayAvailability } from '@/app/[locale]/browse/[id]/components/DayAvailability';
import { PointsOfInterest } from '@/app/[locale]/browse/[id]/components/PointsOfInterest';
import {
  MOCK_FOOD_AND_BARS,
  MOCK_PLACES_OF_INTEREST,
  MOCK_TRANSPORTATION
} from '@/app/[locale]/browse/[id]/components/mocks';

export const MeetingRoomDetails = () => {
  const { t } = useTranslation();

  return (
    <>
      <div className="border border-black border-dashed h-[268px]">MAIN IMAGE</div>
      <div className="p-6">
        <p className="text-body-xl text-strong">Nice meeting room in Vesterbro</p>
        <p className="text-body-sm text-default mt-2">Vesterbro, Copenhagen</p>
        <p className="text-body-xl text-strong font-light mt-6">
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
        <div className="border border-black border-dashed h-[240px] my-12">IMAGE 1</div>
        <div className="mb-6">
          <Separator type="horizontal" />
        </div>
        <div className="border border-black border-dashed h-[526px] my-12">IMAGE 2</div>
        <DescriptionWithHeadline
          headline={'Long description 1'}
          description={'Lorem ipsum dolor sit amet consectetur. Scelerisque a nulla fringilla lectus quis enim quam'}
        />
        <p className="text-body-md text-default mb-6">
          Lorem ipsum dolor sit amet consectetur. Mauris viverra fermentum diam fringilla nunc. Non sollicitudin libero
          justo orci adipiscing urna augue sit aliquam. Lectus convallis lectus faucibus ipsum nisl odio tempus. Mattis
          nibh ac mauris tortor. Gravida orci habitant hendrerit viverra vivamus aliquam.
        </p>
        <p className="text-body-md text-default">
          Risus eu urna vel quam. Morbi turpis orci sed viverra dui tincidunt diam pellentesque eget. Enim purus aliquet
          feugiat in est libero malesuada tincidunt tempus. Et diam scelerisque magna diam. In egestas vulputate aenean
          nec hendrerit phasellus urna. Quis quis sed habitant elit pellentesque a ut bibendum neque.
        </p>
        <div className="my-12">
          <Separator type="horizontal" />
        </div>
        <DescriptionWithHeadline
          headline={'Long description 2'}
          description={'Lorem ipsum dolor sit amet consectetur. Scelerisque a nulla fringilla lectus quis enim quam'}
        />
        <p className="text-body-md text-default mt-6">
          Risus eu urna vel quam. Morbi turpis orci sed viverra dui tincidunt diam pellentesque eget. Enim purus aliquet
          feugiat in est libero malesuada tincidunt tempus. Et diam scelerisque magna diam. In egestas vulputate aenean
          nec hendrerit phasellus urna. Quis quis sed habitant elit pellentesque a ut bibendum neque.
        </p>
        <div className="border border-black border-dashed h-[526px] my-12">IMAGE 3</div>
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
        <div className="mt-12">
          <YourHost />
        </div>
        <div className="my-12">
          <Separator type="horizontal" />
        </div>
        <p className="text-display-sm font-medium mb-8 text-strong">{t('browse:details.availability')}</p>
        <DayAvailability day={t('browse:details.monday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
        <div className="my-2">
          <DayAvailability day={t('browse:details.tuesday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
        </div>
        <DayAvailability day={t('browse:details.wednesday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
        <div className="my-2">
          <DayAvailability day={t('browse:details.thursday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
        </div>
        <DayAvailability day={t('browse:details.friday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
        <div className="my-2">
          <DayAvailability day={t('browse:details.saturday')} openingHours={'10:00 AM'} closingHours={'11:00 PM'} />
        </div>
        <DayAvailability day={t('browse:details.sunday')} openingHours={'10:00 AM'} closingHours={'9:00 PM'} />
        <div className="my-12">
          <Separator type="horizontal" />
        </div>

        <p className="text-display-sm font-medium text-strong">{t('browse:details.location')}</p>
        <div className="border border-black border-dashed h-[397px] my-8">MAP</div>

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
        <p className="text-strong text-display-xs font-medium mb-2">{t('browse:details.strict')}</p>
        <p className="text-display-sm font-medium text-strong mt-12">{t('browse:details.otherSpacesByThisHost')}</p>
      </div>
    </>
  );
};
