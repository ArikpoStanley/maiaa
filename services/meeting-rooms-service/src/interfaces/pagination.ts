import { z } from 'zod';

export const PaginationSchema = z.object({
  pageNumber: z.number(),
  pageSize: z.number(),
  hasNext: z.boolean().optional(),
});

export type Pagination = z.infer<typeof PaginationSchema>;
