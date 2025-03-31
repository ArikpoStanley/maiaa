import { StripePaymentService } from '../../../payment/stripe-payment.service';
import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequest } from '../../booking-request.model';
import { BookingRequestState } from './booking-request.state';

export class WaitingForPaymentState extends BookingRequestState {
  private paymentService: StripePaymentService;

  constructor(
    bookingRequest: BookingRequest,
    paymentService: StripePaymentService,
  ) {
    super(bookingRequest);
    this.paymentService = paymentService;
  }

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

  async execute(payload: {
    initiatePayment: boolean;
    paymentIntentId?: string;
  }) {
    if (payload.initiatePayment) {
      try {
        //TODO: I need to check if client has stripe-customer-id, if not we first need to create stripe-customer for this client which will require update user on idms-service..
        // I don't like idea of creating stripe-customer in idms when somebody create account...

        //TODO: add types for StripePaymentIntent
        const paymentIntent = await this.paymentService.createPaymentIntent({
          amount: this.bookingRequest.totalPrice * 100,
          currency: 'usd',
          metadata: { bookingRequestId: this.bookingRequest.id },
        });
        // return paymentIntent.client_secret; //TODO: should I store this in database??
      } catch (error) {
        console.error('Error creating payment intent:', error);
        throw new Error('Failed to initiate payment.');
      }
    } else if (payload.paymentIntentId) {
      try {
        //TODO: add types for StripePaymentIntent
        const paymentIntent = await this.paymentService.getPaymentIntent(
          payload as any,
        );
        if (paymentIntent.status === 'succeeded') {
          this.bookingRequest.status = BookingRequestStatus.CONFIRMED;
        } else {
          console.error(
            'Payment was not successful. Payment Intent Status:',
            paymentIntent.status,
          );
          throw new Error('Payment was not successful.');
        }
      } catch (error) {
        console.error('Error retrieving payment intent:', error);
        throw new Error('Failed to verify payment.');
      }
    } else {
      this.bookingRequest.status = BookingRequestStatus.CANCELED_BY_USER;
    }
  }

  async rollback(payload: any): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
