import { z } from 'zod';

export const ForgotPasswordDTO = z.object({
  email: z.string()
});

export type ForgotPasswordDTO = z.infer<typeof ForgotPasswordDTO>;
