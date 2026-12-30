export const business = {
  name: 'Desert Rose Passengers Transport LLC',
  shortName: 'Desert Rose Transport',
  tagline: 'Passenger transport in Dubai since 2006.',
  established: 2006,
  whatsapp: '+971509200722',
  mobile: '+971509200722',
  landline: '+97143584116',
  emails: ['desertbus@gmail.com', 'info@desertbuses.com'],
  address: 'Jasem Mohammed Darwish Building, Office 407, Al Qusais Industrial Area 4, Dubai, UAE',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jasem+Mohammed+Darwish+Building+Office+407+Al+Qusais+Industrial+Area+4+Dubai+UAE',
  about: [
    'Established in 2006, Desert Rose Passengers Transport LLC is based in Dubai, UAE.',
    'Tell us your route, date and group size. Our team will discuss a suitable transport arrangement with you.',
  ],
}

// Enquiry categories, not a published list of confirmed vehicles or routes.
export const destinations = [
  {
    id: 'staff-transport', name: 'Staff transport', state: 'Business travel',
    description: 'Discuss regular transport for your team.',
    overview: 'Share your pickup points, working hours and passenger count. We can discuss a transport plan for your team.',
    highlights: ['Pickup and drop-off points', 'Schedule and travel dates', 'Expected passenger count'],
    homeImage: '/images/desert-rose-home-staff.webp', homeAlt: 'Staff shuttle arriving at a Dubai office building',
    image: '/images/desert-rose-options-staff.webp', alt: 'Interior of a passenger shuttle at a business campus',
    detailImage: '/images/desert-rose-detail-staff.webp', detailAlt: 'Staff shuttle leaving a Dubai campus at dawn',
  },
  {
    id: 'group-travel', name: 'Group travel', state: 'Passenger transport',
    description: 'Plan a journey for a group of passengers.',
    overview: 'Let us know where your group needs to go and how many people are travelling. We will discuss the available options.',
    highlights: ['Route and destination', 'Group size', 'Preferred departure time'],
    homeImage: '/images/desert-rose-home-group.webp', homeAlt: 'Travelers boarding a coach by a Dubai waterfront',
    image: '/images/desert-rose-options-group.webp', alt: 'Passenger coach at a coastal stop',
    detailImage: '/images/desert-rose-detail-group.webp', detailAlt: 'Passenger coach beside a UAE desert landscape at sunset',
  },
  {
    id: 'airport-transfers', name: 'Airport transfers', state: 'Arrivals & departures',
    description: 'Enquire about airport pickup or drop-off.',
    overview: 'Send your flight time, pickup location and passenger count to discuss an airport transfer.',
    highlights: ['Flight date and time', 'Pickup or drop-off point', 'Passengers and luggage'],
    homeImage: '/images/desert-rose-home-airport.webp', homeAlt: 'Passenger minibus by an airport terminal',
    image: '/images/desert-rose-options-airport.webp', alt: 'Luggage being loaded into an airport transfer minibus',
    detailImage: '/images/desert-rose-detail-airport.webp', detailAlt: 'Passenger minibus near an airport terminal at dawn',
  },
  {
    id: 'event-transport', name: 'Event transport', state: 'Group movement',
    description: 'Coordinate travel for an event or gathering.',
    overview: 'Tell us the venue, schedule and group size. We can discuss transport for your event.',
    highlights: ['Event venue', 'Travel schedule', 'Number of guests'],
    homeImage: '/images/desert-rose-home-event.webp', homeAlt: 'Passenger shuttle outside an exhibition hall at dusk',
    image: '/images/desert-rose-options-event.webp', alt: 'Minibuses outside an illuminated conference venue',
    detailImage: '/images/desert-rose-detail-event.webp', detailAlt: 'Passenger coach at a convention center after sunset',
  },
  {
    id: 'city-transfers', name: 'City transfers', state: 'Point to point',
    description: 'Ask about a journey across the city.',
    overview: 'Share your starting point, destination and preferred time to enquire about city transport.',
    highlights: ['Starting point', 'Destination', 'Travel time'],
    homeImage: '/images/desert-rose-home-city.webp', homeAlt: 'Passenger minibus on a Dubai business district street',
    image: '/images/desert-rose-options-city.webp', alt: 'Passenger shuttle at a Dubai city intersection',
    detailImage: '/images/desert-rose-detail-city.webp', detailAlt: 'Passenger minibus crossing a Dubai road at blue hour',
  },
  {
    id: 'custom-routes', name: 'Custom routes', state: 'Made for your trip',
    description: 'Tell us your route and travel requirements.',
    overview: 'If your journey needs several stops or a specific schedule, send the details and we will discuss what is possible.',
    highlights: ['Route and stops', 'Travel date', 'Passenger count'],
    homeImage: '/images/desert-rose-home-custom.webp', homeAlt: 'Coach traveling along a UAE desert highway',
    image: '/images/desert-rose-options-custom.webp', alt: 'Driver reviewing a route before departure',
    detailImage: '/images/desert-rose-detail-custom.webp', detailAlt: 'Coach on a branching UAE highway at sunrise',
  },
]

export const vehicles = [
  {
    id: 'small-groups', name: 'Small groups',
    description: 'Share your passenger count and route to discuss suitable transport.',
    image: '/images/desert-rose-fleet-small.webp', alt: 'Compact passenger minibus in a transport yard',
    features: ['Group size', 'Pickup and drop-off', 'Travel date'],
  },
  {
    id: 'large-groups', name: 'Larger groups',
    description: 'Enquire about transport for more passengers or multiple stops.',
    image: '/images/desert-rose-fleet-large.webp', alt: 'Full-size passenger coach at a UAE terminal',
    features: ['Passenger count', 'Route and stops', 'Preferred schedule'],
  },
]
