import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { StateMachineManager } from './state-machine/state-machine-manager';
import { BookingRequest } from './booking-request.model';
import { BookingRequestStatus } from './booking-request-status.enum';
import { BOOKING_REQUEST_REPOSITORY } from './booking-request.constants';
import { BookingRequestRepository } from './booking-request.repository.interface';
import { PAYMENT_SERVICE } from '../payment/payment.constants';
import { StripePaymentService } from '../payment/stripe-payment.service';
import { CreateBookingRequestDTO } from './http/dto/create-booking-request.dto';
import { MEETING_ROOMS_REPOSITORY } from '../meeting-rooms/meeting-rooms.constants';
import { MeetingRoomRepository } from '../meeting-rooms/meeting-rooms.repository.interface';
import {
  BookingRequestItem,
  BookingRequestItemAddon,
} from './booking-request-item.model';
import { PricingCalculator } from '../pricing/pricing-calculator';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { BookingRequestAdditionalInformations } from './additional-informations/booking-request-additional-informations.interface';
import { convertTo24Hour, createDateObject, getDayOfWeek } from '../../utils';
import { EventTypesEnum } from 'src/enums/event-types.enum';
import {
  AddonPurchaseConstraints,
  MeetingRoomReservationConstraints,
} from '../pricing/pricing-plan/pricing-plan.model';
import { PricingPlanType } from '../pricing/pricing-plan/pricing-plan-type.enum';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class BookingRequestService {
  private MAX_NUMER_OF_BOOKING_DAYS: number;
  private stateMachineManager: StateMachineManager;

  constructor(
    @Inject(MEETING_ROOMS_REPOSITORY)
    private meetingRoomsRepository: MeetingRoomRepository,
    @Inject(BOOKING_REQUEST_REPOSITORY)
    private bookingRequestRepository: BookingRequestRepository,
    @Inject(PAYMENT_SERVICE)
    private paymentService: StripePaymentService,
    private configService: ConfigService,
  ) {
    this.stateMachineManager = new StateMachineManager(
      this.bookingRequestRepository,
      this.paymentService,
    );
    this.MAX_NUMER_OF_BOOKING_DAYS = this.configService.getOrThrow(
      'MAX_NUMER_OF_BOOKING_DAYS',
    );
  }

  async create(
    createBookingRequestPayload: CreateBookingRequestDTO,
    clientId: string,
  ): Promise<BookingRequest> {
    const desiredMeetingRoom = await this.meetingRoomsRepository.findOneById(
      createBookingRequestPayload.meetingRoomId,
    );
    if (!desiredMeetingRoom) {
      throw new NotFoundException(
        `[BookingRequestService] - Meeting room with id ${createBookingRequestPayload.meetingRoomId} not found`,
      );
    }
    const bookingRequest = new BookingRequest();
    bookingRequest.meetingRoom = desiredMeetingRoom;
    bookingRequest.clientId = clientId;
    bookingRequest.status = BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL;
    bookingRequest.additionalInformations = this.createAdditionalInformations(
      createBookingRequestPayload,
    );
    bookingRequest.commentsAndRequestForEvent =
      createBookingRequestPayload.commentsAndRequestForEvent;

    const bookingRequestItems = await this.createBookingRequestItems(
      desiredMeetingRoom,
      bookingRequest,
      createBookingRequestPayload,
    );
    bookingRequest.items = bookingRequestItems;
    const pricingCalculator: PricingCalculator = new PricingCalculator();
    // need to be called after bookingRequestItems are created since calculation is based on them
    bookingRequest.totalPrice =
      pricingCalculator.calculatePrice(bookingRequest);

    bookingRequest.history = [
      {
        dateTime: new Date(),
        actorId: bookingRequest.clientId,
        oldStatus: undefined,
        newStatus: BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL,
        actionPayload: {
          message: 'booking request is created',
        },
      },
    ];

    // set authoriship for new booking request
    bookingRequest.createdAt = new Date();
    bookingRequest.createdBy = clientId;
    bookingRequest.allowedToRead = [clientId, desiredMeetingRoom.hostId];
    bookingRequest.allowedToEdit = [clientId, desiredMeetingRoom.hostId];

    const savedBookingRequest =
      await this.bookingRequestRepository.create(bookingRequest);
    return savedBookingRequest;
  }

  private createAdditionalInformations(
    payload: CreateBookingRequestDTO,
  ): BookingRequestAdditionalInformations {
    if (!payload.additionalInformation) {
      throw new BadRequestException(
        '[BookingRequestService] additionalInformation is missing',
      );
    }

    if (
      payload.additionalInformation.isBookingForSomeoneElse &&
      !payload.additionalInformation.bookerInfo
    ) {
      throw new BadRequestException(
        '[BookingRequestService] additionalInformation.bookerInfo is required when booking for someone else',
      );
    }

    return {
      ...payload.additionalInformation,
      bookerInfo: payload.additionalInformation.bookerInfo
        ? {
            ...payload.additionalInformation.bookerInfo,
          }
        : undefined,
    };
  }

  private async createBookingRequestItems(
    meetingRoom: MeetingRoom,
    bookingRequest: BookingRequest,
    createBookingRequestPayload: CreateBookingRequestDTO,
  ): Promise<BookingRequestItem[]> {
    if (!createBookingRequestPayload.bookingRquestItems.length) {
      throw new BadRequestException(
        `Booking request must specify booking at least for one day`,
      );
    }
    if (
      createBookingRequestPayload.bookingRquestItems.length >
      this.MAX_NUMER_OF_BOOKING_DAYS
    ) {
      throw new BadRequestException(
        `Booking request must specify booking at most for ${this.MAX_NUMER_OF_BOOKING_DAYS} days`,
      );
    }

    const bookingRequestItemDates: Date[] = [];
    const bookingRequestItems: BookingRequestItem[] = [];
    for (let bookingRequestItemPayload of createBookingRequestPayload.bookingRquestItems) {
      const bookingRequestItem = await this.createBookingRequestItem(
        meetingRoom,
        bookingRequest,
        bookingRequestItemPayload,
      );
      bookingRequestItems.push(bookingRequestItem);
      bookingRequestItemDates.push(bookingRequestItem.startDateAndTime);
    }

    bookingRequestItemDates.sort((a, b) => a.getTime() - b.getTime());
    // Check if each date is exactly one day apart from the previous date
    for (let i = 1; i < bookingRequestItemDates.length; i++) {
      const prevDate = bookingRequestItemDates[i - 1];
      const currentDate = bookingRequestItemDates[i];

      const differenceInDays = Math.floor(
        (currentDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (differenceInDays > 1) {
        throw new BadRequestException(
          'Booking request must specify consecutive days for booking',
        );
      }
    }

    for (let bookingRequestItem of bookingRequestItems) {
      const hasOverlapintForThisBookingRequestItem =
        await this.bookingRequestRepository.hasOverlapingForMeetingRoomIdAndApprovedByVendor(
          bookingRequestItem.meetingRoom.id as string,
          bookingRequestItem.startDateAndTime,
          bookingRequestItem.endDateAndTime,
        );

      if (hasOverlapintForThisBookingRequestItem) {
        throw new BadRequestException(
          `Booking request with ${bookingRequestItem.startDateAndTime} nad ${bookingRequestItem.endDateAndTime} has overlaping with other booking request item for same meeting room`,
        );
      }
    }

    return bookingRequestItems;
  }

  private async createBookingRequestItem(
    meetingRoom: MeetingRoom,
    bookingRequest: BookingRequest,
    bookingRequestItemPayload: CreateBookingRequestDTO['bookingRquestItems'][0],
  ): Promise<BookingRequestItem> {
    const newBookingRequestItem = new BookingRequestItem();
    newBookingRequestItem.meetingRoom = meetingRoom;
    newBookingRequestItem.bookingRequest = bookingRequest;
    newBookingRequestItem.commentsAndSpecialRequests =
      bookingRequestItemPayload.commentsAndSpecialRequests;

    this.setBookingRequestItemGuestNumber(
      meetingRoom,
      newBookingRequestItem,
      bookingRequestItemPayload,
    );

    this.setBookingRequestItemAvaiablity(
      meetingRoom,
      newBookingRequestItem,
      bookingRequestItemPayload,
    );

    this.setBookingRequestEventType(
      meetingRoom,
      newBookingRequestItem,
      bookingRequestItemPayload,
    );

    this.setBookingRequestItemPricingPlan(
      meetingRoom,
      newBookingRequestItem,
      bookingRequestItemPayload,
    );

    this.setBookingRequestItemAddons(
      meetingRoom,
      newBookingRequestItem,
      bookingRequestItemPayload,
    );

    return newBookingRequestItem;
  }

  private setBookingRequestItemGuestNumber(
    meetingRoom: MeetingRoom,
    newBookingRequestItem: BookingRequestItem,
    bookingRequestItemPayload: CreateBookingRequestDTO['bookingRquestItems'][0],
  ): BookingRequestItem {
    if (meetingRoom.capacity < bookingRequestItemPayload.guests) {
      throw new BadRequestException(
        `[BookingRequestService] number of guests (${bookingRequestItemPayload.guests} can not be larged then meeting room capacity ${meetingRoom.capacity})`,
      );
    }
    newBookingRequestItem.guests = bookingRequestItemPayload.guests;
    return newBookingRequestItem;
  }

  private setBookingRequestItemAvaiablity(
    meetingRoom: MeetingRoom,
    newBookingRequestItem: BookingRequestItem,
    bookingRequestItemPayload: CreateBookingRequestDTO['bookingRquestItems'][0],
  ) {
    // check avaiability of meeting room for that day
    const dayOfWeek = getDayOfWeek(new Date(bookingRequestItemPayload.day));
    const avaiabilityForDay = meetingRoom.getAvaiablityForDay(dayOfWeek);

    if (!avaiabilityForDay.available) {
      throw new BadRequestException(
        `[BookingRequestService] date avaiablity check failed for ${bookingRequestItemPayload.day}`,
      );
    }

    const meetingRoomStartAvaiablityForDay = convertTo24Hour(
      avaiabilityForDay.from,
    );
    const bookingRequestStartTime = convertTo24Hour(
      bookingRequestItemPayload.startTime,
    );

    if (bookingRequestStartTime < meetingRoomStartAvaiablityForDay) {
      throw new BadRequestException(
        `[BookingRequestService] startTime avaiablity check failed for ${bookingRequestItemPayload.day}-${bookingRequestItemPayload.startTime}`,
      );
    }

    const meetingRoomEndAvaiablityForDay = convertTo24Hour(
      avaiabilityForDay.to,
    );
    const bookingRequestEndTime = convertTo24Hour(
      bookingRequestItemPayload.endTime,
    );

    if (bookingRequestEndTime > meetingRoomEndAvaiablityForDay) {
      throw new BadRequestException(
        `[BookingRequestService] endTime avaiablity check failed for ${bookingRequestItemPayload.day}-${bookingRequestItemPayload.endTime}`,
      );
    }
    newBookingRequestItem.startDateAndTime = createDateObject(
      bookingRequestItemPayload.day,
      bookingRequestItemPayload.startTime,
    );
    newBookingRequestItem.endDateAndTime = createDateObject(
      bookingRequestItemPayload.day,
      bookingRequestItemPayload.endTime,
    );

    return newBookingRequestItem;
  }

  private setBookingRequestEventType(
    meetingRoom: MeetingRoom,
    newBookingRequestItem: BookingRequestItem,
    bookingRequestItemPayload: CreateBookingRequestDTO['bookingRquestItems'][0],
  ): BookingRequestItem {
    if (
      !meetingRoom.eventTypes.includes(
        bookingRequestItemPayload.eventType as EventTypesEnum,
      )
    ) {
      throw new BadRequestException(`[BookingRequestService]`);
    }
    newBookingRequestItem.eventType = bookingRequestItemPayload.eventType;
    return newBookingRequestItem;
  }

  private setBookingRequestItemPricingPlan(
    meetingRoom: MeetingRoom,
    newBookingRequestItem: BookingRequestItem,
    bookingRequestItemPayload: CreateBookingRequestDTO['bookingRquestItems'][0],
  ): BookingRequestItem {
    const desiredPricingPlan = meetingRoom.pricingPlans.find(
      (pricingPlan) =>
        pricingPlan.id === bookingRequestItemPayload.pricingPlanId,
    );
    if (!desiredPricingPlan) {
      throw new BadRequestException(
        `[BookingRequestService] - pricing plan for ${bookingRequestItemPayload.day} is not valid`,
      );
    }

    let bookingRequestItemPriceWithOutAddons = desiredPricingPlan.amount;
    if (desiredPricingPlan.type == PricingPlanType.PER_PERSON) {
      bookingRequestItemPriceWithOutAddons *= newBookingRequestItem.guests;
    }

    const minimumCharge = (
      desiredPricingPlan?.reservationConstraints as MeetingRoomReservationConstraints
    )?.minimumCharge;
    if (minimumCharge && minimumCharge > bookingRequestItemPriceWithOutAddons) {
      throw new BadRequestException(
        `[BookingRequestService] - bookingRequestItem for day ${bookingRequestItemPayload.day} is below minimumCharge constraint`,
      );
    }

    newBookingRequestItem.pricingPlan = desiredPricingPlan;
    return newBookingRequestItem;
  }

  private setBookingRequestItemAddons(
    meetingRoom: MeetingRoom,
    newBookingRequestItem: BookingRequestItem,
    bookingRequestItemPayload: CreateBookingRequestDTO['bookingRquestItems'][0],
  ): BookingRequestItem {
    const validAddons: BookingRequestItemAddon[] = [];

    for (const requestedAddon of bookingRequestItemPayload.addOns) {
      const meetingRoomAddon = meetingRoom.addOns.find(
        (meetingRoomAddon) => meetingRoomAddon.id === requestedAddon.id,
      );
      if (!meetingRoomAddon) {
        throw new BadRequestException(
          `[BookingRequestService] - addOn with id ${requestedAddon.id} is not supported for this meeting room`,
        );
      }

      const minimumNumberOfSelectionsConstraint = (
        meetingRoomAddon.pricingPlan
          .reservationConstraints as AddonPurchaseConstraints
      ).minimumSelectionAmount;

      if (
        minimumNumberOfSelectionsConstraint &&
        (!requestedAddon.config.count ||
          minimumNumberOfSelectionsConstraint > requestedAddon.config?.count)
      ) {
        throw new BadRequestException(
          `[BookingRequestService] - minimum number of selection for addOn ${meetingRoomAddon.name} is ${minimumNumberOfSelectionsConstraint}`,
        );
      }

      validAddons.push({
        ...meetingRoomAddon,
        config: {
          count: requestedAddon.config.count,
        },
      });
    }
    newBookingRequestItem.addOns = validAddons;
    return newBookingRequestItem;
  }

  async update(
    bookingRequestId: string,
    userId: string,
    payload: any,
  ): Promise<BookingRequest> {
    const bookingRequest =
      await this.bookingRequestRepository.findOneById(bookingRequestId);
    if (!bookingRequest) {
      throw new NotFoundException(
        `[BookingRequestService] - update - booking request with id ${bookingRequestId} not found`,
      );
    }

    const isUserAllowedToEditBookingRequest =
      bookingRequest.allowedToEdit.includes(userId);
    if (!isUserAllowedToEditBookingRequest) {
      throw new ForbiddenException(
        `[BookingRequestService] - update - user with id ${userId} is not allowed to change booking request with id ${bookingRequestId}`,
      );
    }

    const currentState = this.stateMachineManager.loadState(bookingRequest);
    const newState = await this.stateMachineManager.execute(
      userId,
      currentState,
      payload,
    );
    return newState.getBookingRequest();
  }

  async findAllByMeetingRoomAndStatus(
    meetingRoomId: string,
    status?: BookingRequestStatus,
  ): Promise<BookingRequest[]> {
    return this.bookingRequestRepository.findAllByMeetingRoomIdAndStatus(
      meetingRoomId,
      status,
    );
  }

  async findOneById(bookingRequestId: string): Promise<BookingRequest | null> {
    return this.bookingRequestRepository.findOneById(bookingRequestId);
  }

  async findOneByPaymentIntentId(
    paymentIntentId: string,
  ): Promise<BookingRequest | null> {
    return this.bookingRequestRepository.findOneByPaymentIntentId(
      paymentIntentId,
    );
  }
}
