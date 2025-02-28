import { CancellationPolicyType } from '../types/cancellation-policy.type';
import { CancellationPoliciesEnum } from '@/app/[locale]/browse/enums/cancellation-policies.enum';
import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';

export const CANCELLATION_POLICIES: FilterElementType[] = [
  {
    name: CancellationPoliciesEnum.Flexible,
    translation: 'browse:cancellationPolicies.flexible.title',
    isSelected: false
  },
  {
    name: CancellationPoliciesEnum.Moderate,
    translation: 'browse:cancellationPolicies.moderate.title',
    isSelected: false
  },
  {
    name: CancellationPoliciesEnum.Firm,
    translation: 'browse:cancellationPolicies.firm.title',
    isSelected: false
  },
  {
    name: CancellationPoliciesEnum.Strict,
    translation: 'browse:cancellationPolicies.strict.title',
    isSelected: false
  }
];

export const CANCELLATION_POLICIES_MODAL_DESCRIPTIONS: CancellationPolicyType[] = [
  {
    name: CancellationPoliciesEnum.Flexible,
    title: 'browse:cancellationPolicies.flexible.title',
    descriptions: [
      'browse:cancellationPolicies.flexible.description1',
      'browse:cancellationPolicies.flexible.description2',
      'browse:cancellationPolicies.flexible.description3'
    ]
  },
  {
    name: CancellationPoliciesEnum.Moderate,
    title: 'browse:cancellationPolicies.moderate.title',
    descriptions: [
      'browse:cancellationPolicies.moderate.description1',
      'browse:cancellationPolicies.moderate.description2',
      'browse:cancellationPolicies.moderate.description3'
    ]
  },
  {
    name: CancellationPoliciesEnum.Firm,
    title: 'browse:cancellationPolicies.firm.title',
    descriptions: [
      'browse:cancellationPolicies.firm.description1',
      'browse:cancellationPolicies.firm.description2',
      'browse:cancellationPolicies.firm.description3',
      'browse:cancellationPolicies.firm.description4'
    ]
  },
  {
    name: CancellationPoliciesEnum.Strict,
    title: 'browse:cancellationPolicies.strict.title',
    descriptions: [
      'browse:cancellationPolicies.strict.description1',
      'browse:cancellationPolicies.strict.description2',
      'browse:cancellationPolicies.strict.description3',
      'browse:cancellationPolicies.strict.description4'
    ]
  }
];
