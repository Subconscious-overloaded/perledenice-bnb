import type { Room } from './types'

// Dedicated image per accommodation type. These direct image URLs also avoid
// relying on root-level repository files being served by Next.js.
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
    description: 'A bright and welcoming room inspired by the warm colours of the Riviera. A peaceful base for discovering Nice.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85',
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
    description: 'An elegant Riviera-style room with refined gold details, burgundy accents, soft bedding and a balcony atmosphere.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85',
    amenities: ['Free Wi-Fi', 'Private balcony', 'King bed', 'Air conditioning', 'Minibar', 'Room service'],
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
    description: 'A spacious apartment for families or longer stays, with generous living space and a Riviera-inspired garden mood.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef1d7737f?auto=format&fit=crop&w=1400&q=85',
    amenities: ['Free Wi-Fi', 'Kitchen', 'Washing machine', '2 Bathrooms', 'Living area', 'Air conditioning'],
  },
]
