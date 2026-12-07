import type { Room } from './types'

export const ROOMS: Room[] = [
  {
    id: 'standard-1',
    title: 'Standard Room',
    type: 'standard',
    pricePerNight: 95,
    guests: 2,
    beds: '1 Double bed',
    bathrooms: 1,
    size: '20 m²',
    description:
      'Cozy and bright room with a view of the city. Perfect for a romantic getaway in Nice.',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Free Wi-Fi', 'Private bathroom', 'Air conditioning', 'Flat-screen TV'],
  },
  {
    id: 'deluxe-1',
    title: 'Deluxe Room',
    type: 'deluxe',
    pricePerNight: 145,
    guests: 2,
    beds: '1 King bed',
    bathrooms: 1,
    size: '30 m²',
    description:
      'Elegant room with a balcony overlooking the Mediterranean. Includes premium bedding.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    amenities: [
      'Free Wi-Fi',
      'Private balcony',
      'King bed',
      'Air conditioning',
      'Minibar',
      'Room service',
    ],
  },
  {
    id: 'apartment-1',
    title: 'Apartment',
    type: 'apartment',
    pricePerNight: 210,
    guests: 4,
    beds: '1 King bed + 1 Sofa bed',
    bathrooms: 2,
    size: '55 m²',
    description:
      'Spacious apartment ideal for families or longer stays. Fully equipped kitchen and living area.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    amenities: [
      'Free Wi-Fi',
      'Kitchen',
      'Washing machine',
      '2 Bathrooms',
      'Living area',
      'Air conditioning',
    ],
  },
]
