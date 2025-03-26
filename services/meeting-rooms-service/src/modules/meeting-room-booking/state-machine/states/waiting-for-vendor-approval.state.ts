import { PricingCalculator } from '../../../pricing/pricing-calculator';
import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequestState } from './booking-request.state';

export class WaitingForVendorApprovalState extends BookingRequestState {
  isAutomatedState(): boolean {
    return false;
  }
  isFinalState(): boolean {
    return false;
  }

  onStateEnter(payload: any): Promise<void> {
    throw new Error('Method not implemented.');
  }
  onStateExit(payload: any): Promise<void> {
    throw new Error('Method not implemented.');
  }

  async execute(payload: { vendorApproval: boolean }): Promise<void> {
    if (payload.vendorApproval) {
      const pricingCalculator: PricingCalculator = new PricingCalculator();
      const totalPrice = pricingCalculator.calculatePrice(this.bookingRequest);
      this.bookingRequest.totalPrice = totalPrice;
      this.bookingRequest.status = BookingRequestStatus.WAITING_FOR_PAYMENT;
    } else {
      this.bookingRequest.status = BookingRequestStatus.CANCELED_BY_VENDOR;
    }
  }

  async rollback(payload: any): Promise<void> {
    console.log('[WaitingForVendorApprovalState] - rollback');
  }
}
