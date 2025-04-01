import { BadRequestException } from '@nestjs/common';
import { BookingRequest } from '../../meeting-room-booking/booking-request.model';

//TODO: refine logic in future
export class PricingCalculator {
  private rules: any;

  constructor(rules?: any) {
    this.rules = rules ?? [];
  }

  calculatePrice(bookingRequest: BookingRequest): {
    amount: number;
    currency: string;
  } {
    let { basePrice, currency } = this.calculateBasePrice(bookingRequest);

    for (const rule of this.rules) {
      if (this.isRuleApplicable(rule, bookingRequest)) {
        basePrice = this.applyRule(rule, basePrice, bookingRequest);
      }
    }
    return {
      amount: basePrice,
      currency,
    };
  }

  private calculateBasePrice(bookingRequest: BookingRequest): {
    basePrice: number;
    currency: string;
  } {
    let basePrice = 0;
    let currency = '';
    for (const bookingRequestItem of bookingRequest.items) {
      basePrice += bookingRequestItem.price.amount;
      if (currency && currency != bookingRequestItem.price.currency) {
        throw new BadRequestException(
          '[PricingCalculator] - mixing currencies',
        );
      }
      currency = bookingRequestItem.price.currency;
    }
    return { basePrice, currency };
  }

  private isRuleApplicable(rule: any, bookingRequest: BookingRequest): boolean {
    const condition = rule.condition;
    if (!condition) return true;

    for (const key in condition) {
      const bookingValue = this.getBookingValue(bookingRequest, key);
      const ruleValue = condition[key];

      if (Array.isArray(ruleValue)) {
        if (!ruleValue.includes(bookingValue)) return false;
      } else if (bookingValue !== ruleValue) {
        return false;
      }
    }
    return true;
  }

  private getBookingValue(bookingRequest: BookingRequest, key: string): any {
    return null;
    // if (key === 'dayOfWeek') {
    //   const startDate = new Date(bookingRequest.startDate);
    //   const dayOfWeek = startDate.toLocaleDateString('en-US', {
    //     weekday: 'long',
    //   });
    //   return dayOfWeek;
    // } //... handle other keys
    // return null;
  }

  private applyRule(
    rule: any,
    price: number,
    bookingRequest: BookingRequest,
  ): number {
    const action = rule.action;
    if (action.discountPercentage) {
      return price * (1 - action.discountPercentage / 100);
    } //... handle other actions
    return price;
  }
}
