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
  /** Additional views of the room, used by the demo detail-page gallery. */
  gallery?: string[]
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
  breakfastGuests?: number
  guestName: string
  guestEmail: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createdAt: string
}
