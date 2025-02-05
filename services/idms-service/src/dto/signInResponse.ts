import { z } from 'zod';

export const SignInResponseDTO = z.object({
  accessToken: z.string().nullish(),
  idToken: z.string().nullish(),
  tokenType: z.string().nullish()
});

export type SignInResponseDTO = z.infer<typeof SignInResponseDTO>;
