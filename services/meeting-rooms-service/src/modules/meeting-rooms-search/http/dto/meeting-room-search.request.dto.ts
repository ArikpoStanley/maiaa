import { z } from 'zod';
import { PaginationSchema } from '../../../../interfaces/pagination';

// Enum-like Zod schema for FilterCategory
const FilterCategorySchema = z.union([
  z.literal('cancellationPolicy'),
  z.literal('accesibilityAndCertifications'),
  z.literal('styles'),
  z.literal('venueOfferings'),
  z.literal('eventTypes'),
  z.literal('amenities'),
  z.literal('pricing'),
]);

export type FilterCategory = z.infer<typeof FilterCategorySchema>;

// Zod schema for FilterPricingValue
const FilterPricingValueSchema = z.object({
  isFullDay: z.boolean().optional(),
  isHalfDay: z.boolean().optional(),
  isPerPerson: z.boolean().optional(),
  isPerMeetingRoom: z.boolean().optional(),
  min: z.number(),
  max: z.number(),
  currency: z.string(), // Assuming any string is valid for currency
});

export type FilterPricingValue = z.infer<typeof FilterPricingValueSchema>;

// Zod schema for FilterCategoryValues
const FilterCategoryValuesSchema = z.union([
  z.string(),
  z.array(z.string()),
  FilterPricingValueSchema,
]);

export type FilterCategoryValues = z.infer<typeof FilterCategoryValuesSchema>;

// Zod schema for location
const LocationSchema = z.object({
  city: z.string(),
  country: z.string(),
  neighborhood: z.string().optional(),
});

// Zod schema for MeetingRoomsSearchRequestDTO
export const MeetingRoomsSearchRequestDTOSchema = z.object({
  location: LocationSchema.optional(),
  numberOfGuests: z.number().optional(),
  date: z.string().optional(),
  filter: z.record(FilterCategorySchema, z.any()).optional(),
  hostId: z.string().optional(),
  // z.record(FilterCategorySchema, FilterCategoryValuesSchema).optional(),
  pagination: PaginationSchema.optional(),
});

export type MeetingRoomsSearchRequestDTO = z.infer<
  typeof MeetingRoomsSearchRequestDTOSchema
>;
