import { z } from 'zod';

const allowedValues = ['LinkedinOIDC', 'Google', 'Microsoft'] as const;

export const SignInExternalIdpDTO = z.object({
  idp: z.enum(allowedValues)
});

export type SignInExternalIdpDTO = z.infer<typeof SignInExternalIdpDTO>;
