import { Checkbox } from '@/app/[locale]/(shared)/components/Checkbox';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ExtrasCounter } from './ExtrasCounter';

interface ExtrasCardProps {
  title: string;
  description: string;
  img: string;
  price: string;
}

const ExtrasCard: React.FC<ExtrasCardProps> = ({ title, description, img, price }) => {
  const { t } = useTranslation();
  const [extraIsSelected, setExtraIsSelected] = useState<boolean>(false);

  return (
    <div className="py-3 px-4 border border-[#e8eaf1] rounded-sm bg-white flex flex-col-reverse tablet:flex-row justify-center gap-4 self-stretch items-start">
      <div className="shrink-0 pt-0.5 hidden tablet:block">
        <Checkbox
          id={`extras-${title}`}
          checked={extraIsSelected}
          onChange={e => setExtraIsSelected(e.target.checked)}
        />
      </div>

      <div className="flex-1 grow">
        <h6 className="text-strong text-body-sm font-medium">{title}</h6>
        <div className="text-default text-body-sm my-2">{description}</div>
        <div className="flex gap-4 items-center tablet:block">
          <div className="tablet:hidden">
            <Checkbox
              id={`extras-${title}`}
              checked={extraIsSelected}
              onChange={e => setExtraIsSelected(e.target.checked)}
            />
          </div>
          <div>
            <span className="text-strong text-body-sm font-medium ">{price}</span>
            <span className="ml-1 text-default text-body-xs">{t('browse:booking.perPerson')}</span>
          </div>
        </div>

        {extraIsSelected && <ExtrasCounter />}
      </div>

      <div className="shrink-0 w-full tablet:w-[116px] ">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/mocks/${img}`}
          className="h-[160px] w-full tablet:w-[116px] tablet:h-[116px] object-cover rounded "
          alt=""
        />
      </div>
    </div>
  );
};

export default ExtrasCard;
