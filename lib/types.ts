export type Room = {
  id: string
  title: string
  type: 'standard' | 'deluxe' | 'apartment'
  pricePerNight: number
  guests: number
  beds: string
  bathrooms: number
  size: string
  description: string
  image: string
  amenities: string[]
}

export type Booking = {
  id: string
  roomId: string
  roomTitle: string
  checkIn: string
  checkOut: string
  guests: number
  nights: number
  total: number
  /** Number of guests requesting breakfast on each morning; omitted on older demo bookings. */
  breakfastGuests?: number
  guestName: string
  guestEmail: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createdAt: string
}
