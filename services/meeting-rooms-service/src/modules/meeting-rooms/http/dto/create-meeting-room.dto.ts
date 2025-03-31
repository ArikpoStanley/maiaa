import { z } from 'zod';
import { GalleryImageCategory } from '../../gallery/gallery-image-category.enum';
import { EventTypesEnum } from 'src/enums/event-types.enum';
import { StylesEnum } from 'src/enums/styles.enum';

export const CreateMeetingRoomDTOSchema = z.object({
  name: z.string(),
  about: z.string(),
  gallery: z.array(
    z.object({
      title: z.string().optional(),
      subtitle: z.string().optional(),
      description: z.string().optional(),
      image: z.string(),
      category: z.nativeEnum(GalleryImageCategory),
    }),
  ),
  primaryLocation: z.object({
    city: z.string(),
    country: z.string(),
    postalCode: z.number(),
    lon: z.number(),
    lat: z.number(),
    neighborhood: z.string(),
  }),
  secondaryLocation: z.object({
    city: z.string(),
    country: z.string(),
    postalCode: z.number(),
    lon: z.number(),
    lat: z.number(),
    neighborhood: z.string(),
  }),
  capacity: z.number(),
  availability: z.object({
    MONDAY: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    TUESDAY: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    WEDNESDAY: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    THURSDAY: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    FRIDAY: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    SATURDAY: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    SUNDAY: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
  }),
  size: z.number(),
  hostId: z.string(),
  pricing: z.object({
    options: z.object({
      scheme: z.enum(['per-meeting-room', 'per-person']),
    }),
    half: z.object({
      length: z.number(),
      rate: z.object({
        amount: z.number(),
        currency: z.string(),
      }),
      minimumCharge: z.object({
        amount: z.number(),
        currency: z.string(),
      }),
    }),
    full: z.object({
      length: z.number(),
      rate: z.object({
        amount: z.number(),
        currency: z.string(),
      }),
      minimumCharge: z.object({
        amount: z.number(),
        currency: z.string(),
      }),
    }),
  }),
  amenities: z.array(
    z.object({
      icon: z.string(),
      name: z.string(),
      description: z.string(),
    }),
  ),
  addOns: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      descriptions: z.string(),
      icon: z.string(),
      price: z.object({
        amount: z.number(),
        currency: z.string(),
      }),
    }),
  ),
  styles: z.array(
    z.enum([
      StylesEnum.Bohemian,
      StylesEnum.Charming,
      StylesEnum.Industrial,
      StylesEnum.Luxurious,
      StylesEnum.Modern,
      StylesEnum.VibrantAndLively,
    ]),
  ),
  eventTypes: z.array(
    z.enum([
      EventTypesEnum.Meeting,
      EventTypesEnum.Teamwork,
      EventTypesEnum.Workshop,
      EventTypesEnum.Presentation,
      EventTypesEnum.Kickoff,
      EventTypesEnum.Brainstorming,
      EventTypesEnum.BoardMeeting,
      EventTypesEnum.PrivateWorkspace,
      EventTypesEnum.Exhibition,
      EventTypesEnum.PhotoShoot,
      EventTypesEnum.FilmProduction,
      EventTypesEnum.Offsite,
    ]),
  ),
  venueOfferings: z.array(
    z.object({
      name: z.string(),
    }),
  ),
  accessibiltyAndCertifications: z.array(z.object({ name: z.string() })),
  // transportation: z.array(
  //   z.object({
  //     name: z.string(),
  //     distance: z.number(),
  //   }),
  // ),
  nearbyLocations: z.array(
    z.object({
      name: z.string(),
      distance: z.string(),
      category: z.enum(['places', 'foodAndBars', 'transportation']),
    }),
  ),
  transitionTime: z.number(),
  cancellationPolicy: z.object({
    name: z.string(),
    duration: z.object({
      amount: z.number(),
      unit: z.enum(['hours', 'days']),
    }),
  }),
  paymentDeadlineInSeconds: z.number().gt(3600), // it has to give client at least one hour to pay
});

export type CreateMeetingRoomDTO = z.infer<typeof CreateMeetingRoomDTOSchema>;
