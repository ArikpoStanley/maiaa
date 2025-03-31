interface BookerInfo {
  firstName: string;
  lastName: string;
  company: string;
  phoneNumber: string;
  email: string;
}

export interface BookingRequestAdditionalInformations {
  comanyName: string;
  contactNumber: string;
  isBookingForSomeoneElse: boolean;
  bookerInfo?: BookerInfo;
}
