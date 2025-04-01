import { formatDateToYMD, formatTimeTo12Hour } from '../../../../utils';
import { BookingRequest } from '../../booking-request.model';
import { CreateBookingResponseDTO } from './create-booking-response.dto';

export class CreateMeetingRoomResponseMapper {
  static map(bookinkgRequest: BookingRequest): CreateBookingResponseDTO {
    return {
      id: bookinkgRequest.id,
      meetingRoomId: bookinkgRequest.meetingRoom.id as string,
      commentsAndRequestForEvent: bookinkgRequest.commentsAndRequestForEvent,
      bookingRquestItems: bookinkgRequest.items.map((item) => {
        return {
          guests: item.guests,
          day: formatDateToYMD(item.startDateAndTime),
          startTime: formatTimeTo12Hour(item.startDateAndTime),
          endTime: formatTimeTo12Hour(item.endDateAndTime),
          eventType: item.eventType,
          pricingPlanId: item.pricingPlan.id as string,
          pricingPlanConfiguration: {},
          commentsAndSpecialRequests: item.commentsAndSpecialRequests,
          addOns: item.addOns.map((addOn) => {
            return {
              id: addOn.id as string,
              config: addOn.config,
            };
          }),
        };
      }),
      additionalInformation: bookinkgRequest.additionalInformations,
    };
  }
}
