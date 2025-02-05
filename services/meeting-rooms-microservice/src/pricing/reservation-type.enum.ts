import { BadRequestException } from '@nestjs/common';

export enum ReservationType {
  HALF_DAY = 'half-day',
  FULL_DAY = 'full-day',
}

export const toReservationType = (type: string): ReservationType => {
  switch (type) {
    case 'half-day': {
      return ReservationType.HALF_DAY;
    }
    case 'full-day': {
      return ReservationType.FULL_DAY;
    }
    default: {
      throw new BadRequestException(
        `${type} is not valid ReservationType value`,
      );
    }
  }
};
