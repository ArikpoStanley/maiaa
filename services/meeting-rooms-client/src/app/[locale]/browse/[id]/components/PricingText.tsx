import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';
import { useTranslation } from 'react-i18next';

interface IProps {
  minimumCharge: string;
  price: string;
  currency: string;
  hours: string;
  type: VenueLengthEnum;
}

export const PricingText = (props: IProps) => {
  const { t } = useTranslation();

  const typeTranslation = props.type === VenueLengthEnum.FullDay ? 'browse:details.fullDay' : 'browse:details.halfDay';

  return (
    <>
      <div className="flex items-center justify-between text-body-md text-strong">
        <p>
          {t(typeTranslation)} ({props.hours} {t('browse:details.hours')})
        </p>
        <p>
          {props.price} {props.currency}
        </p>
      </div>
      <div className="flex  items-center justify-between text-default text-body-xs mt-1">
        <p>{t('browse:details.minimumCharge')}</p>
        <p>
          {props.minimumCharge} {props.currency}
        </p>
      </div>
    </>
  );
};
