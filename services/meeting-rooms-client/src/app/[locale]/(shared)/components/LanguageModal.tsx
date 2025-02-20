'use client';

import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';
import { useContext, useState } from 'react';
import { Modal } from '@/app/[locale]/(shared)/components/Modal';
import { useTranslation } from 'react-i18next';
import { LanguageBox } from './LanguageBox';
import { SUPPORTED_LANGUAGES } from '@/app/[locale]/(shared)/constants/supported-languages';
import { LanguageEnum } from '@/app/[locale]/(shared)/enums/language.enum';
import { CurrencyEnum } from '@/app/[locale]/(shared)/enums/currency-enum';
import { SUPPORTED_CURRENCIES } from '@/app/[locale]/(shared)/constants/supported-currencies';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';

export const LanguageModal = () => {
  const {
    isLanguageModalOpen,
    setIsLanguageModalOpen,
    selectedLanguage,
    setSelectedLanguage,
    selectedCurrency,
    setSelectedCurrency
  } = useContext(LanguageContext);
  const { t } = useTranslation();

  const [currentSelectedLanguage, setCurrentSelectedLanguage] = useState<LanguageEnum>(selectedLanguage);
  const [currentSelectedCurrency, setCurrentSelectedCurrency] = useState<CurrencyEnum>(selectedCurrency);
  const isMobile = useIsMobile()

  const content = (
    <div className="space-y-6 p-6">
      <p className="text-default text-label-sm font-semibold leading-none mb-4">{t('common:nav.language')}</p>
      <div className="flex gap-4">
        {SUPPORTED_LANGUAGES.map(language => (
          <LanguageBox
            key={language}
            name={t(`common:nav.${language}`)}
            description={t(`common:nav.${language}Description`)}
            isSelected={currentSelectedLanguage === language}
            onClick={() => setCurrentSelectedLanguage(language)}
          />
        ))}
      </div>

      <p className="text-default text-label-sm font-semibold leading-none mb-4">{t('common:nav.currency')}</p>
      <div className="flex gap-4">
        {SUPPORTED_CURRENCIES.map(currency => (
          <LanguageBox
            key={currency}
            name={t(`common:nav.${currency}`)}
            description={t(`common:nav.${currency}Description`)}
            isSelected={currentSelectedCurrency === currency}
            onClick={() => setCurrentSelectedCurrency(currency)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <Modal
      size="md"
      title={t('common:nav.languageAndCurrency')}
      isOpen={isLanguageModalOpen}
      heightFitContent={!isMobile}
      content={content}
      onClose={() => setIsLanguageModalOpen(false)}
      onContinue={() => {
        setSelectedLanguage(currentSelectedLanguage);
        setSelectedCurrency(currentSelectedCurrency);
        setIsLanguageModalOpen(false);
      }}
    />
  );
};
