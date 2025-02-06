import { BadRequestException } from '@nestjs/common';

export enum PricingPlanType {
  PEER_MEETING_ROOM = 'per-meeting-room',
  PER_PERSON = 'per-person',
}

export const toPricingPlanType = (type: string) => {
  switch (type) {
    case 'per-meeting-room': {
      return PricingPlanType.PEER_MEETING_ROOM;
    }
    case 'per-person': {
      return PricingPlanType.PER_PERSON;
    }
    default: {
      throw new BadRequestException(
        `${type} is not valid PricingPlanType value`,
      );
    }
  }
};
