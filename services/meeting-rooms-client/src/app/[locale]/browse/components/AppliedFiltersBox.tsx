import { IconButton } from '@ui/IconButton';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IProps {
  name: string;
  onRemove: () => void;
}

export const AppliedFiltersBox = ({ name, onRemove }: IProps) => {
  const { t } = useTranslation();

  return (
    <div className="rounded-full border py-1 pl-6 flex items-center w-fit">
      <p className="text-body-sm text-strong">{t(name)}</p>
      <IconButton className="mx-2" onClick={onRemove} icon="close.svg" size="sm" buttonType="link" />
    </div>
  );
};
