import { z } from 'zod';

export const SignInRequestDTO = z.object({
  email: z.string(),
  password: z.string()
});

export type SignInRequestDTO = z.infer<typeof SignInRequestDTO>;
