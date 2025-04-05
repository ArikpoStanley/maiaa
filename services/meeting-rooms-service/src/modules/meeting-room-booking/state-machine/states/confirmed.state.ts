import { BookingRequestState } from './booking-request.state';

export class ConfirmedState extends BookingRequestState {
  async onStateEnter(payload: any): Promise<void> {
    console.log('[ConfirmedState] - onStateEnter');
  }
  async execute(payload: any): Promise<void> {
    console.log('[ConfirmedState] - execute');
  }
  async rollback(payload: any): Promise<void> {
    console.log('[ConfirmedState] - rollback');
  }
  async onStateExit(payload: any): Promise<void> {
    console.log('[ConfirmedState] - onStateExit');
  }
  isAutomatedState(): boolean {
    return false;
  }
  isFinalState(): boolean {
    return false;
  }
}
