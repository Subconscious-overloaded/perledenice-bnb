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
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80&fit=crop',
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
      'https://images.unsplash.com/photo-1578672388567-73bb59068962?w=800&q=80&fit=crop',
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
      'https://images.unsplash.com/photo-1502672260266-1c1ef1d7737f?w=800&q=80&fit=crop',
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
