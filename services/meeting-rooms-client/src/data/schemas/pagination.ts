import { z } from 'zod';

export const PaginationSchema = z.object({
  pageNumber: z.number(),
  pageSize: z.number()
});
export type PaginationType = z.infer<typeof PaginationSchema>;
