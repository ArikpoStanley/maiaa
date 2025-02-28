import { CancellationPoliciesEnum } from '@/app/[locale]/browse/enums/cancellation-policies.enum';

export type CancellationPolicyType = {
  name: CancellationPoliciesEnum;
  title: string;
  descriptions: string[];
};
