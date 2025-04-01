import { z } from 'zod';

export const CreateBookingRequestDTOSchema = z.object({
  meetingRoomId: z.string(),
  commentsAndRequestForEvent: z.string().optional(),

  // for each day there will be one element in array
  bookingRquestItems: z.array(
    z.object({
      guests: z.number(),
      day: z.string(), // it date of that day
      startTime: z.string(), // it should be startTime like 9am
      endTime: z.string(), // it should be startTime like 5pm
      eventType: z.string(),
      pricingPlanId: z.string(), // pricing plan for that day
      pricingPlanConfiguration: z.object({}), //TODO: don't know now how this will be modeled
      commentsAndSpecialRequests: z.string().optional(),
      addOns: z.array(
        z.object({
          id: z.string(),
          config: z.object({
            count: z.number().optional(),
          }),
        }),
      ),
    }),
  ),

  additionalInformation: z.object({
    comanyName: z.string(),
    contactNumber: z.string(),
    isBookingForSomeoneElse: z.boolean(),
    bookerInfo: z
      .object({
        firstName: z.string(),
        lastName: z.string(),
        company: z.string(),
        phoneNumber: z.string(),
        email: z.string(),
      })
      .optional(),
  }),
});

export type CreateBookingRequestDTO = z.infer<
  typeof CreateBookingRequestDTOSchema
>;
