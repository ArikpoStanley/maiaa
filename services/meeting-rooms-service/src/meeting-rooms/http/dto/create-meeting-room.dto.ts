import { z } from 'zod';
import { GalleryImageCategory } from '../../gallery/gallery-image-category.enum';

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
    monday: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    tuesday: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    wednesday: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    thursday: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    friday: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    saturday: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
    sunday: z.object({
      available: z.boolean(),
      from: z.string(),
      to: z.string(),
    }),
  }),
  size: z.number(),
  host: z.object({
    id: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    image: z.string(),
    about: z.string(),
  }),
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
    z.enum(['professional', 'casual', 'privacy', 'creative', 'lively']),
  ),
  eventTypes: z.array(
    z.enum([
      'bussinesMeeting',
      'teamwork',
      'workshop',
      'presentation',
      'kickoff',
      'brainstorming',
      'boardMeeting',
      'privateWorkspace',
      'exibition',
      'photoShoot',
      'filmProduction',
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
  activities: z.array(
    z.object({
      name: z.string(),
      distance: z.number(),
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
});

export type CreateMeetingRoomDTO = z.infer<typeof CreateMeetingRoomDTOSchema>;
