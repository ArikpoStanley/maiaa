import { create } from 'zustand';

export interface DailyBookingData {
  numberOfGuests: number;
  startTime: string | null;
  endTime: string | null;
  eventType: string | null;
  comments: string;
}

export interface AdditionalInfoData {
  company: string;
  contactNumber: string;
  bookingOnBehalf: boolean;
  firstName: string;
  lastName: string;
  onBehalfContactNumber: string;
  onBehalfPhoneNumber: string;
  onBehalfEmail: string;
}

interface BookingFormState {
  dailyData: Record<string, DailyBookingData>;
  additionalInfo: AdditionalInfoData;
}

interface BookingFormActions {
  initializeDays: (dates: string[]) => void;
  updateDailyDetail: (date: string, field: keyof DailyBookingData, value: any) => void;
  getDayData: (date: string) => DailyBookingData;
  updateAdditionalInfo: (field: keyof AdditionalInfoData, value: any) => void;
}

const defaultDailyState: DailyBookingData = {
  numberOfGuests: 1,
  startTime: '',
  endTime: null,
  eventType: null,
  comments: ''
};

const defaultAdditionalInfoState: AdditionalInfoData = {
  company: '',
  contactNumber: '',
  bookingOnBehalf: false,
  firstName: '',
  lastName: '',
  onBehalfContactNumber: '',
  onBehalfPhoneNumber: '',
  onBehalfEmail: ''
};

export const useBookingFormStore = create<BookingFormState & BookingFormActions>((set, get) => ({
  dailyData: {},
  additionalInfo: defaultAdditionalInfoState,
  initializeDays: (dates: string[]) => {
    set(state => {
      const newDailyData = { ...state.dailyData };
      let needsUpdate = false;
      dates.forEach(date => {
        if (!newDailyData[date]) {
          newDailyData[date] = { ...defaultDailyState };
          needsUpdate = true;
        }
      });
      return needsUpdate ? { dailyData: newDailyData } : {};
    });
  },

  updateDailyDetail: (date, field, value) => {
    set(state => ({
      dailyData: {
        ...state.dailyData,
        [date]: {
          ...state.dailyData[date],
          [field]: value
        }
      }
    }));
  },

  getDayData: (date: string) => {
    const state = get();
    return state.dailyData[date] || defaultDailyState;
  },
  updateAdditionalInfo: (field, value) => {
    set(state => ({
      additionalInfo: {
        ...state.additionalInfo,
        [field]: value
      }
    }));
  }
}));
