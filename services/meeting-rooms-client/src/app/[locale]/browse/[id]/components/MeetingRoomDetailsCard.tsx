import { useTranslation } from 'react-i18next';

interface IProps {
  name: string;
  image: string;
  description: string;
  price: number;
  currency: string;
  priceType: 'per-person' | 'per-space' | 'per-day';
  availability: 'half-day' | 'full-day' | 'both';
}

export const MeetingRoomDetailsCard = (props: IProps) => {
  return (
    <>
      <div className="desktop:hidden">
        <MeetingRoomDetailsCardMobile {...props} />
      </div>
      <div className="hidden desktop:block">
        <MeetingRoomDetailsCardDesktop {...props} />
      </div>
    </>
  );
};

const MeetingRoomDetailsCardDesktop = ({
  name,
  image,
  description,
  priceType,
  currency,
  price,
  availability
}: IProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex">
      <img className="w-[116px] h-[116px] rounded-xs object-cover" src={image} alt="add-on" />
      <div className="pl-6 w-full flex flex-col justify-between">
        <div>
          <p className="text-display-xs font-medium text-strong">{name}</p>
          <p className="text-default text-body-sm mt-2">{description}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-default text-label-xs">
            <span className="text-strong text-label-sm font-medium mr-1">
              {price} {currency}
            </span>
            {priceType === 'per-person'
              ? t('browse:details.perPerson')
              : priceType === 'per-day'
                ? t('browse:details.perDay')
                : t('browse:details.perSpace')}
          </p>
          <p className="text-default text-label-xs">
            {availability === 'half-day'
              ? t('browse:details.halfDayAvailability')
              : availability === 'full-day'
                ? t('browse:details.fullDayAvailability')
                : t('browse:details.halfAndFullDayAvailability')}
          </p>
        </div>
      </div>
    </div>
  );
};

const MeetingRoomDetailsCardMobile = ({
  name,
  image,
  description,
  priceType,
  currency,
  price,
  availability
}: IProps) => {
  const { t } = useTranslation();

  return (
    <>
      <img src={image} alt="add-on" />
      <p className="text-display-xs font-medium text-strong my-4">{name}</p>
      <p className="text-default text-body-md mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <p className="text-default text-label-xs">
          <span className="text-strong text-label-sm font-medium mr-1">
            {price} {currency}
          </span>
          {priceType === 'per-person'
            ? t('browse:details.perPerson')
            : priceType === 'per-day'
              ? t('browse:details.perDay')
              : t('browse:details.perSpace')}
        </p>
        <p className="text-default text-label-xs">
          {availability === 'half-day'
            ? t('browse:details.halfDayAvailability')
            : availability === 'full-day'
              ? t('browse:details.fullDayAvailability')
              : t('browse:details.halfAndFullDayAvailability')}
        </p>
      </div>
    </>
  );
};
