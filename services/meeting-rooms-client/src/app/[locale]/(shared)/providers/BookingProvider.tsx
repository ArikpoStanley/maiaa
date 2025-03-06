import { createContext, ReactElement, useState } from 'react';

interface IBookingProvider {
  isBookingModalOpen: boolean;
  setIsBookingModalOpen: (value: boolean) => void;
}

const defaultContextValue: IBookingProvider = {
  isBookingModalOpen: false,
  setIsBookingModalOpen: () => {}
};

export const BookingContext = createContext<IBookingProvider>(defaultContextValue);

export const BookingProvider = ({ children }: { children: ReactElement }) => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <BookingContext.Provider
      value={{
        isBookingModalOpen,
        setIsBookingModalOpen
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};
