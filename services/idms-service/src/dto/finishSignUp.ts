import { z } from 'zod';

export const FinishSignUpDTO = z.object({
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  company: z.string().optional(),
  phoneNumber: z.string().optional()
});

export type FinishSignUpDTO = z.infer<typeof FinishSignUpDTO>;
