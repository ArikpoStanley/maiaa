module.exports = {
    possibleVenueOffers: [
      { name: 'Barista', category: 'CULINARY_SERVICES' },
      { name: 'Catering', category: 'CULINARY_SERVICES' },
      { name: 'OnsiteChef', category: 'CULINARY_SERVICES' },
      { name: 'BeerTasting', category: 'EXPERIENCES' },
      { name: 'WineTasting', category: 'EXPERIENCES' },
      { name: 'GuidedTours', category: 'EXPERIENCES' },
      { name: 'GroupActivities', category: 'EXPERIENCES' },
      { name: 'Excursions', category: 'EXPERIENCES' }
    ],
    possibleAccessibiltyAndCertification: [
      { name: 'EasyToPark', type: 'ACCESSIBILITY' },
      { name: 'CloseToPublicTransportation', type: 'ACCESSIBILITY' },
      { name: 'Iso20121Certified', type: 'CERTIFICATION' },
      { name: 'GreenKeyCertified', type: 'CERTIFICATION' },
      { name: 'WheelchairAccessible', type: 'ACCESSIBILITY' }
    ],
    possibleEventTypes: [
      'Meeting', 'Teamwork', 'Workshop', 'Presentation', 'Kickoff',
      'Brainstorming', 'BoardMeeting', 'PrivateWorkspace', 'Exhibition',
      'PhotoShoot', 'FilmProduction', 'Offsite'
    ],
    possibleStyles: [
      'Bohemian', 'Charming', 'Industrial', 'Luxurious', 'Modern', 'VibrantAndLively'
    ],
    possibleAddOns: [
      {
        name: 'Coffee',
        descriptions: 'Fresh coffee for guests',
        image: 'coffee_icon.png',
        type: 'other',
      },
      {
        name: 'Morning breakfast',
        descriptions: 'Fresh coffee for guests',
        image: 'coffee_icon.png',
        type: 'other',
      },
      {
        name: 'Big breakfast',
        descriptions: 'Perfect breakfast for the hungry person',
        image: 'coffee_icon.png',
        type: 'other',
      },
      {
        name: 'Fruit',
        descriptions: 'Fresh fruit',
        image: 'coffee_icon.png',
        type: 'other',
      }
    ],
    possibleNearbyLocations: [
      { name: 'Tivoli Garden', distance: '98m', category: 'places' },
      { name: 'Islands Brygge', distance: '120m', category: 'places' },
      { name: 'Frederiks Brygge', distance: '120m', category: 'places' },
      { name: 'Shopping center', distance: '20m', category: 'foodAndBars' },
      { name: 'Kodbyen', distance: '60m', category: 'foodAndBars' },
      { name: 'Carlsberg byen', distance: '120m', category: 'foodAndBars' },
      { name: 'Carlsberg St.', distance: '20m', category: 'transportation' },
      { name: 'Enghavevej St.', distance: '60m', category: 'transportation' },
      { name: 'Havneholmen St.', distance: '120m', category: 'transportation' }
    ],
    avaiableHostIds: ['733428d2-e0d1-707e-9d86-8195e0c8f1a5'],
    meetingRoomsImageUrls: [
      'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
      'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
      'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
      'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-4.webp',
      'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-5.webp',
      'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-6.webp'
    ]
  };