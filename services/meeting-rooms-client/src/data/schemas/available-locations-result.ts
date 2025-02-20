import { z } from 'zod';

export const AvailableLocationsResultSchema = z.object({
  cities: z.array(
    z.object({
      result: z.object({
        city: z.string(),
        country: z.string(),
        neighborhoods: z
          .array(
            z.object({
              name: z.string()
            })
          )
          .optional()
      })
    })
  )
});
export type AvailableLocationsResultType = z.infer<typeof AvailableLocationsResultSchema>;
