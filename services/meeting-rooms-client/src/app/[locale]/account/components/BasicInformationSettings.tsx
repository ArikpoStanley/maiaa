import React from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar } from '../../(shared)/components/Avatar';
import { OutlineButton } from '../../(shared)/components/search/OutlineButton';

const BasicInformationSettings = () => {
  const { t } = useTranslation();

  return (
    <div className='space-y-6'>
      <div className="font-medium text-body-md text-strong">
        {t('account:form.basicInformation.nameAndNumber')}
      </div>

      <div>
        <div className='flex gap-6 items-center'>
          <div className="w-20 h-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/avatar.svg" alt="" className="w-full h-full rounded-full" />
          </div>
          <OutlineButton className={` text-body-sm font-medium !py-2.5 !px-4 `} label={t('account:form.basicInformation.uploadNewPicture')} />
        </div>
      </div>
    </div>
  );
};

export default BasicInformationSettings;
