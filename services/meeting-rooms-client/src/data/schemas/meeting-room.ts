import { z } from 'zod';

export const MeetingRoomSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  primaryLocation: z.object({
    city: z.string(),
    neighborhood: z.string()
  }),
  secondaryLocation: z.object({
    city: z.string(),
    neighborhood: z.string()
  }),
  isFavouirte: z.boolean(),
  numberOfGuests: z.number(),
  gallery: z.object({
    images: z.array(
      z.object({
        image: z.string(),
        category: z.enum(['primary', 'secondary', 'tertiary', 'other'])
      })
    )
  }),
  pricingPlans: z.array(
    z.object({
      reservationType: z.enum(['half-day', 'full-day']),
      type: z.enum(['per-person', 'per-meeting-room']),
      currency: z.enum(['USD', 'DKK', 'EUR']),
      amount: z.number(),
      estimatedAmount: z.number()
    })
  )
});

export type MeetingRoomType = z.infer<typeof MeetingRoomSchema>;
