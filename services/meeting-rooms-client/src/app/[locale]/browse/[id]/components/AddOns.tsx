import { useTranslation } from 'react-i18next';
import { ADD_ONS } from '@/app/[locale]/browse/[id]/components/mocks/mocks';
import { MeetingRoomDetailsCard } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsCard';

export const AddOns = () => {
  const { t } = useTranslation();

  return (
    <>
      <p className="text-display-sm font-medium text-strong">{t('browse:details.addOns')}</p>
      <p className="text-body-md mt-2 text-default mb-6">{t('browse:details.addOnsDescription')}</p>
      {ADD_ONS.map((addOn, index) => (
        <div key={addOn.name} className={index !== ADD_ONS.length - 1 ? 'mb-8' : ''}>
          <MeetingRoomDetailsCard {...addOn} />
        </div>
      ))}
    </>
  );
};
