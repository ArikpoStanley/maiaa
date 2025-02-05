'use client';

import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import Image from 'next/image';

interface IProps {
  password: string;
  validate: boolean;
}

enum ValidationTypes {
  CAPITAL_LETTER,
  NUMBER_OR_SYMBOL,
  CHARACTERS
}

export const PasswordValidator = ({ password, validate }: IProps) => {
  const { t } = useTranslation();

  const validationRules = {
    [ValidationTypes.CHARACTERS]: password.length >= 8,
    [ValidationTypes.CAPITAL_LETTER]: /[A-Z]/.test(password),
    [ValidationTypes.NUMBER_OR_SYMBOL]: /[^a-zA-Z\s]/.test(password)
  };

  const getValidationBullet = (type: ValidationTypes) => {
    if (!validate) {
      return <div className="w-4 h-4 rounded-full border-2 border-nebula-400"></div>;
    }

    const isValid = validationRules[type];

    const validPath = '/icons/checkmark_green.svg';
    const invalidPath = '/icons/error_red.svg';

    return <Image quality={100} width={16} height={16} src={isValid ? validPath : invalidPath} alt="check" />;
  };

  const getValidationLabel = (type: ValidationTypes, label: string) => {
    const isValid = validationRules[type];

    return (
      <label
        className={classNames('ml-2 mt-0.5 text-label-sm', {
          'text-error': !isValid && validate,
          'text-valid': isValid && validate,
          'text-default': !validate
        })}
      >
        {label}
      </label>
    );
  };

  const validationMessages = [
    {
      type: ValidationTypes.CAPITAL_LETTER,
      label: t('authentication:capitalLetterValidator')
    },
    {
      type: ValidationTypes.NUMBER_OR_SYMBOL,
      label: t('authentication:numberOrSymbolValidator')
    },
    {
      type: ValidationTypes.CHARACTERS,
      label: t('authentication:characterValidator')
    }
  ];

  return (
    <div className={'mt-1.5'}>
      {validationMessages.map(({ type, label }) => (
        <div key={label} className="flex items-center mt-1.5">
          {getValidationBullet(type)}
          {getValidationLabel(type, label)}
        </div>
      ))}
    </div>
  );
};
