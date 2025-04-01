import { CreateBookingRequestDTO } from './create-booking-request.dto';

export type CreateBookingResponseDTO = CreateBookingRequestDTO & { id: string };
