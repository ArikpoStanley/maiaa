const { faker }   = require('@faker-js/faker');
const { v4: uuidv4 } = require('uuid');
const fs   = require('fs');
const path = require('path');

const { writeFileSync } = require('fs');
const { join }          = require('path');

const {
    possibleVenueOffers,
    possibleAccessibiltyAndCertification,
    possibleEventTypes,
    possibleAddOns,
    possibleStyles,
    possibleNearbyLocations,
    avaiableHostIds,
    meetingRoomsImageUrls
  } = require('./constants'); 


const vatScenarios = [
  {
    id: 'scenario-a',
    name: 'Scenario A – Not VAT-registered',
    description: 'Vendor is not VAT-registered',
    isVatRegistered: false,
    vatRate: 0,
    vatAppliesTo: 'none',
    appliesToAddons: false
  },
  {
    id: 'scenario-b',
    name: 'Scenario B – VAT on required',
    description: 'Vendor is VAT-registered but applies VAT only when required',
    isVatRegistered: true,
    vatRate: 0.25,
    vatAppliesTo: 'required',
    appliesToAddons: true
  },
  {
    id: 'scenario-c',
    name: 'Scenario C – VAT on all',
    description: 'Vendor is VAT-registered and charges VAT on all bookings',
    isVatRegistered: true,
    vatRate: 0.25,
    vatAppliesTo: 'all',
    appliesToAddons: true
  }
];

// Generate mock data
function generateMockData() {
  // Create base entities
  const amenities = generateAmenities();
  const cancellationPolicies = generateCancellationPolicies();
  const venueOffers = possibleVenueOffers.map(offer => ({
    ...offer,
    id: uuidv4()
  }));
  const accessibilities = possibleAccessibiltyAndCertification.map(item => ({
    ...item,
    id: uuidv4()
  }));
  const addOns = possibleAddOns.map((addon, index) => ({
    ...addon,
    id: uuidv4(),
    pricingPlan: generatePricingPlan(false)
  }));

  // Generate meeting rooms
  const meetingRooms = Array.from({ length: 30 }, (_, i) => 
    generateMeetingRoom(i, amenities, cancellationPolicies, venueOffers, accessibilities, addOns)
  );

  return {
    meetingRooms,
    amenities,
    cancellationPolicies,
    venueOffers,
    accessibilities,
    addOns,
    vatScenarios
  };
}

function generateAmenities() {
  return [
    { id: uuidv4(), name: 'WiFi', category: 'TECHNOLOGY', description: 'High-speed internet access' },
    { id: uuidv4(), name: 'Projector', category: 'EQUIPMENT', description: 'HD projector with HDMI' },
    { id: uuidv4(), name: 'Whiteboard', category: 'EQUIPMENT', description: 'Large whiteboard with markers' },
    { id: uuidv4(), name: 'Air Conditioning', category: 'COMFORT', description: 'Climate control system' },
    { id: uuidv4(), name: 'Coffee Machine', category: 'REFRESHMENTS', description: 'Professional coffee machine' },
    { id: uuidv4(), name: 'Catering', category: 'CATERING', description: 'Catering services available' },
    { id: uuidv4(), name: 'Parking', category: 'FACILITIES', description: 'Free parking available' },
    { id: uuidv4(), name: 'Wheelchair Access', category: 'ACCESSIBILITY', description: 'Fully wheelchair accessible' }
  ];
}

function generateCancellationPolicies() {
  return [
    {
      id: uuidv4(),
      name: 'Flexible',
      duration: { amount: 24, unit: 'hours' }
    },
    {
      id: uuidv4(),
      name: 'Moderate',
      duration: { amount: 3, unit: 'days' }
    },
    {
      id: uuidv4(),
      name: 'Strict',
      duration: { amount: 7, unit: 'days' }
    }
  ];
}

function generatePricingPlan(isForMeetingRoom = true) {
  const types = ['PER_PERSON', 'PER_MEETING_ROOM'];
  const currencies = ['DKK', 'EUR', 'USD'];
   const basePrice = isForMeetingRoom
     ? faker.number.int({ min: 1000, max: 5000 })
     : faker.number.int({ min: 50,  max: 500  });

  return {
    id: uuidv4(),
    type: faker.helpers.arrayElement(types),
    reservationType: faker.helpers.arrayElement(['HALF_DAY', 'FULL_DAY']),
    amount: basePrice,
    estimatedAmount: basePrice * 0.9, // 10% discount as estimated
    currency: faker.helpers.arrayElement(currencies),
    reservationConstraints: isForMeetingRoom
      ? { minimumCharge: basePrice * 0.2, length: 8 }
      : { minimumSelectionAmount: 1 }
  };
}

function generateMeetingRoom(index, amenities, cancellationPolicies, venueOffers, accessibilities, addOns) {
  const vatScenario = vatScenarios[index % vatScenarios.length];
  const pricingPlans = [generatePricingPlan(true), generatePricingPlan(true)];
  const selectedAmenities = faker.helpers.arrayElements(amenities, { min: 3, max: 6 });
  const selectedAddOns = faker.helpers.arrayElements(addOns, { min: 1, max: 3 });
  const selectedVenueOffers = faker.helpers.arrayElements(venueOffers, { min: 2, max: 5 });
  const selectedAccessibilities = faker.helpers.arrayElements(accessibilities, { min: 1, max: 3 });
  const selectedEventTypes = faker.helpers.arrayElements(possibleEventTypes, { min: 2, max: 5 });
  const selectedStyles = faker.helpers.arrayElements(possibleStyles, { min: 1, max: 3 });

  // Generate gallery images
  const gallery = {
    images: Array.from({ length: 3 }, (_, i) => ({
      id: uuidv4(),
      url: meetingRoomsImageUrls[(index + i) % meetingRoomsImageUrls.length],
      category: i === 0 ? 'PRIMARY' : i === 1 ? 'SECONDARY' : 'TERTIARY'
    }))
  };

  // Generate VAT info
  const vatInfo = {
    ...vatScenario,
    vatNumber: vatScenario.isVatRegistered ? `DK${faker.number.int({ min: 10000000, max: 99999999 })}` : null
  };

  return {
    id: uuidv4(),
    name: `Meeting Room ${index + 1} - ${faker.location.city()}`,
    about: faker.lorem.paragraphs(2),
    gallery,
    capacity: faker.number.int({ min: 2,  max: 50 }),
    size:     faker.number.int({ min: 15, max: 200 }),
    transitionTime: faker.number.int({ min: 15, max: 60 }),
    paymentDeadlineInSeconds: 86400, // 24 hours
    vatInfo,
    pricingPlans,
    amenities: selectedAmenities,
    addOns: selectedAddOns,
    venueOffers: selectedVenueOffers,
    accessibiltyAndCertifications: selectedAccessibilities,
    eventTypes: selectedEventTypes,
    styles: selectedStyles,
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
      avatar: `https://i.pravatar.cc/150?img=${index % 70 + 1}`,
      rating: faker.number.float({ min: 3, max: 5, precision: 0.1 }),
      responseTime: faker.number.int({ min: 1, max: 24 }),
      joinedDate: faker.date.past(5).toISOString()
    }
  };
}

// Generate and save the data
const db = generateMockData();
writeFileSync(
      join(__dirname, 'db.json'),
      JSON.stringify(db, null, 2)
    );

console.log('Mock data generated successfully!');