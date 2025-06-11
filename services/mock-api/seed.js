import { faker } from '@faker-js/faker';
import { v4 as uuid } from 'uuid';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { 
    possibleVenueOffers,
    possibleAccessibiltyAndCertification,
    possibleEventTypes,
    possibleStyles,
    possibleAddOns,
    possibleNearbyLocations,
    avaiableHostIds,
    meetingRoomsImageUrls
 } from './constants.js';

 const __filename = fileURLToPath(import.meta.url);
 const __dirname = dirname(__filename);

const vatScenarios = [
  { id: 'scenario-a', name: 'Scenario A – Not VAT-registered', description: 'Vendor is not VAT-registered', isVatRegistered: false, vatRate: 0, vatAppliesTo: 'none', appliesToAddons: false },
  { id: 'scenario-b', name: 'Scenario B – VAT on required', description: 'Vendor is VAT-registered but applies VAT only when required', isVatRegistered: true, vatRate: 0.25, vatAppliesTo: 'required', appliesToAddons: true },
  { id: 'scenario-c', name: 'Scenario C – VAT on all', description: 'Vendor is VAT-registered and charges VAT on all bookings', isVatRegistered: true, vatRate: 0.25, vatAppliesTo: 'all', appliesToAddons: true }
]

function randElem(arr, n) { return faker.helpers.arrayElements(arr, n) }

function mkPricingPlan() {
  const reservationType = faker.helpers.arrayElement(['half-day', 'full-day'])
  const type = faker.helpers.arrayElement(['per-person', 'per-meeting-room'])
  const amount = type === 'per-person' ? faker.number.int({ min: 50, max: 500 }) : faker.number.int({ min: 1000, max: 5000 })
  return { reservationType, type, currency: faker.helpers.arrayElement(['USD', 'DKK', 'EUR']), amount, estimatedAmount: amount * 0.9 }
}

function mkMeetingRoom(i) {
  const vatInfo = { ...vatScenarios[i % vatScenarios.length], vatNumber: vatScenarios[i % vatScenarios.length].isVatRegistered ? `DK${faker.number.int({ min: 10000000, max: 99999999 })}` : null }
  const gallery = { images: meetingRoomsImageUrls.slice(0, 3).map((url, idx) => ({ image: url, category: ['primary', 'secondary', 'tertiary'][idx] })) }
  return {
    id: uuid(),
    title: `Meeting Room ${i + 1}`,
    description: faker.lorem.paragraphs(2),
    about: faker.lorem.paragraphs(2),
    primaryLocation: { city: faker.location.city(), neighborhood: faker.location.street() },
    secondaryLocation: { city: faker.location.city(), neighborhood: faker.location.street() },
    isFavouirte: faker.datatype.boolean(),
    numberOfGuests: faker.number.int({ min: 2, max: 50 }),
    gallery,
    pricingPlans: [mkPricingPlan(), mkPricingPlan()],
    capacity: faker.number.int({ min: 2, max: 50 }),
    size: faker.number.int({ min: 15, max: 200 }),
    transitionTime: faker.number.int({ min: 15, max: 60 }),
    paymentDeadlineInSeconds: 86400,
    vatInfo,
    amenities: randElem(generateAmenities(), { min: 3, max: 6 }),
    addOns: randElem(generateAddOns(), { min: 1, max: 3 }),
    venueOffers: randElem(generateVenueOffers(), { min: 2, max: 5 }),
    accessibiltyAndCertifications: randElem(generateAccessibilities(), { min: 1, max: 3 }),
    eventTypes: randElem(possibleEventTypes, { min: 2, max: 5 }),
    styles: randElem(possibleStyles, { min: 1, max: 3 }),
    nearbyLocations: possibleNearbyLocations,
    availability: {
      MONDAY: { available: true, from: '08:00', to: '18:00' },
      TUESDAY: { available: true, from: '08:00', to: '18:00' },
      WEDNESDAY: { available: true, from: '08:00', to: '18:00' },
      THURSDAY: { available: true, from: '08:00', to: '18:00' },
      FRIDAY: { available: true, from: '08:00', to: '18:00' },
      SATURDAY: { available: faker.datatype.boolean(), from: '10:00', to: '16:00' },
      SUNDAY: { available: false, from: '00:00', to: '23:59' }
    },
    host: {
      id: avaiableHostIds[0],
      name: faker.company.name(),
      avatar: `https://i.pravatar.cc/150?img=${i % 70 + 1}`,
      rating: faker.number.float({ min: 3, max: 5, precision: 0.1 }),
      responseTime: faker.number.int({ min: 1, max: 24 }),
      joinedDate: faker.date.past({ years: 5 }).toISOString()
    }
  }
}

function generateAmenities() {
  return [
    { id: uuid(), name: 'WiFi', category: 'TECHNOLOGY', description: 'High-speed internet' },
    { id: uuid(), name: 'Projector', category: 'EQUIPMENT', description: 'HD projector' },
    { id: uuid(), name: 'Whiteboard', category: 'EQUIPMENT', description: 'Large whiteboard' },
    { id: uuid(), name: 'Air Conditioning', category: 'COMFORT', description: 'Climate control' },
    { id: uuid(), name: 'Coffee Machine', category: 'REFRESHMENTS', description: 'Coffee machine' },
    { id: uuid(), name: 'Catering', category: 'CATERING', description: 'Catering services' },
    { id: uuid(), name: 'Parking', category: 'FACILITIES', description: 'Free parking' },
    { id: uuid(), name: 'Wheelchair Access', category: 'ACCESSIBILITY', description: 'Wheelchair accessible' }
  ]
}

function generateVenueOffers() { return possibleVenueOffers.map(v => ({ ...v, id: uuid() })) }
function generateAccessibilities() { return possibleAccessibiltyAndCertification.map(a => ({ ...a, id: uuid() })) }
function generateAddOns() { return possibleAddOns.map(a => ({ ...a, id: uuid(), pricingPlan: mkPricingPlan() })) }

const db = {
  meetingRooms: Array.from({ length: 30 }).map((_, i) => mkMeetingRoom(i)),
  amenities: generateAmenities(),
  cancellationPolicies: [
    { id: uuid(), name: 'Flexible', duration: { amount: 24, unit: 'hours' } },
    { id: uuid(), name: 'Moderate', duration: { amount: 3, unit: 'days' } },
    { id: uuid(), name: 'Strict', duration: { amount: 7, unit: 'days' } }
  ],
  venueOffers: generateVenueOffers(),
  accessibilities: generateAccessibilities(),
  addOns: generateAddOns(),
  vatScenarios
}

writeFileSync(join(__dirname, 'db.json'), JSON.stringify(db, null, 2));
console.log('mock data generated')
