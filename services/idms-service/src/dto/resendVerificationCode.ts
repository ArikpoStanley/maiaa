import { z } from 'zod';

export const ResendVerificationCodeDTO = z.object({
  email: z.string()
});

export type ResendVerificationCodeDTO = z.infer<
  typeof ResendVerificationCodeDTO
>;
