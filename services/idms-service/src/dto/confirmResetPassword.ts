import { z } from 'zod';

export const ConfirmResetPasswordDTO = z.object({
  email: z.string(),
  password: z.string(),
  code: z.string()
});

export type ConfirmResetPasswordDTO = z.infer<typeof ConfirmResetPasswordDTO>;
