import { z } from 'zod';
import { PaginationSchema } from '@/data/schemas/pagination';
import { LocationSchema } from '@/data/schemas/location';

const FilterSchema = z.object({
  cancellationPolicy: z.array(z.string()).optional(),
  accesibilityAndCertifications: z.array(z.string()).optional(),
  styles: z.array(z.string()).optional(),
  venueOfferings: z.array(z.string()).optional(),
  eventTypes: z.array(z.string()).optional(),
  amenities: z.array(z.string()).optional(),
  pricing: z
    .object({
      isFullDay: z.boolean().optional(),
      min: z.number().optional(),
      max: z.number().optional(),
      currency: z.string()
    })
    .optional()
});

export const MeetingRoomsSearchRequestDTOSchema = z.object({
  location: LocationSchema.optional(),
  numberOfGuests: z.number().optional(),
  date: z.string().optional(),
  filter: FilterSchema.optional(),
  pagination: PaginationSchema.optional()
});

export type MeetingRoomsSearchRequestDTO = z.infer<typeof MeetingRoomsSearchRequestDTOSchema>;
