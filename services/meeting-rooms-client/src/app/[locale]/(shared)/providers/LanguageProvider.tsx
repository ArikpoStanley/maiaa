import { createContext, ReactElement, useState } from 'react';
import { LanguageEnum } from '@/app/[locale]/(shared)/enums/language.enum';
import { CurrencyEnum } from '@/app/[locale]/(shared)/enums/currency-enum';

interface ILanguageProvider {
  selectedLanguage: LanguageEnum;
  selectedCurrency: CurrencyEnum;
  isLanguageModalOpen: boolean;
  setIsLanguageModalOpen: (value: boolean) => void;
  setSelectedLanguage: (value: LanguageEnum) => void;
  setSelectedCurrency: (value: CurrencyEnum) => void;
}

const defaultContextValue: ILanguageProvider = {
  selectedCurrency: CurrencyEnum.Euro,
  selectedLanguage: LanguageEnum.English,
  isLanguageModalOpen: false,
  setIsLanguageModalOpen: () => {},
  setSelectedLanguage: () => {},
  setSelectedCurrency: () => {}
};

export const LanguageContext = createContext<ILanguageProvider>(defaultContextValue);

export const LanguageProvider = ({ children }: { children: ReactElement }) => {
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageEnum>(LanguageEnum.English);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyEnum>(CurrencyEnum.Euro);

  return (
    <LanguageContext.Provider
      value={{
        isLanguageModalOpen,
        selectedLanguage,
        selectedCurrency,
        setSelectedCurrency,
        setSelectedLanguage,
        setIsLanguageModalOpen
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
