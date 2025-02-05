import { z } from 'zod';

export const SignUpRequestDTO = z.object({
  email: z.string(),
  password: z.string()
});

export type SignUpRequestDTO = z.infer<typeof SignUpRequestDTO>;
