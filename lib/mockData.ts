import type { Room } from './types'

const villaImage = (filename: string) =>
  `https://raw.githubusercontent.com/Subconscious-overloaded/perledenice-bnb/main/villa/${filename}`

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
    description: 'A warm, sunlit room inspired by the graceful details and soft Riviera palette of Perledenice.',
    image: villaImage('01_standard_morning_00001_.png'),
    gallery: [
      villaImage('01_standard_morning_00001_.png'),
      villaImage('02_standard_twin_00001_.png'),
      villaImage('03_standard_bathroom_00001_.png'),
      villaImage('04_standard_vanity_00001_.png'),
    ],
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
    description: 'An elegant suite with glowing evening light, rich burgundy accents and a private Riviera balcony.',
    image: villaImage('05_deluxe_suite_00001_.png'),
    gallery: [
      villaImage('05_deluxe_suite_00001_.png'),
      villaImage('06_deluxe_evening_00001_.png'),
      villaImage('07_deluxe_balcony_00001_.png'),
      villaImage('08_deluxe_sitting_00001_.png'),
    ],
    amenities: ['Free Wi-Fi', 'Private balcony', 'King bed', 'Air conditioning', 'Minibar', 'Sitting area'],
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
    description: 'A generous, home-like apartment with a welcoming living room, kitchen and space for the whole family.',
    image: villaImage('09_apartment_living_00001_.png'),
    gallery: [
      villaImage('09_apartment_living_00001_.png'),
      villaImage('10_apartment_kitchen_00001_.png'),
      villaImage('11_apartment_dining_00001_.png'),
      villaImage('12_apartment_bedroom_00001_.png'),
    ],
    amenities: ['Free Wi-Fi', 'Kitchen', 'Washing machine', '2 Bathrooms', 'Living area', 'Air conditioning'],
  },
]

export const VILLA_IMAGES = {
  exterior: villaImage('13_exterior_facade_00001_.png'),
  pool: villaImage('14_pool_daytime_00001_.png'),
  poolEvening: villaImage('15_pool_evening_00001_.png'),
  teaParty: villaImage('16_tea_party_00001_.png'),
  romanticDinner: villaImage('17_romantic_dinner_00001_.png'),
  gardenBreakfast: villaImage('18_garden_breakfast_00001_.png'),
  spa: villaImage('19_spa_jacuzzi_00001_.png'),
  entrance: villaImage('20_welcome_entrance_00001_.png'),
}
