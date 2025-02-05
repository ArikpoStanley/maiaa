import { z } from 'zod';

export const SignUpConfirmDTO = z.object({
  email: z.string(),
  code: z.string()
});

export type SignUpConfirmDTO = z.infer<typeof SignUpConfirmDTO>;
