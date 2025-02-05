import { z } from 'zod';

export const VerifyTokenDTO = z.object({
  token: z.string()
});

export type VerifyTokenDTO = z.infer<typeof VerifyTokenDTO>;
