import type { Room, Booking } from './types'
import { ROOMS } from './mockData'

const ROOMS_KEY = 'perledenice_rooms'
const BOOKINGS_KEY = 'perledenice_bookings'

// Migrate old demo defaults after the owner replaces the image collection.
const LEGACY_ROOM_IMAGES: Record<string, string[]> = {
  'standard-1': [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80&fit=crop',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
    '/room-deluxe.png',
  ],
  'deluxe-1': [
    'https://images.unsplash.com/photo-1578672388567-73bb59068962?w=800&q=80&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85',
    '/room-deluxe.png',
  ],
  'apartment-1': [
    'https://images.unsplash.com/photo-1502672260266-1c1ef1d7737f?w=800&q=80&fit=crop',
    'https://images.unsplash.com/photo-1502672260266-1c1ef1d7737f?auto=format&fit=crop&w=1400&q=85',
    '/terrace.png',
  ],
}

export function getRooms(): Room[] {
  if (typeof window === 'undefined') return []
  const raw = localStorage.getItem(ROOMS_KEY)
  return raw ? JSON.parse(raw) : []
}

export function saveRooms(rooms: Room[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(ROOMS_KEY, JSON.stringify(rooms))
}

export function initRooms() {
  if (typeof window === 'undefined') return
  const raw = localStorage.getItem(ROOMS_KEY)
  if (!raw) {
    saveRooms(ROOMS)
    return
  }

  try {
    const savedRooms: Room[] = JSON.parse(raw)
    const migratedRooms = savedRooms.map((savedRoom) => {
      const defaultRoom = ROOMS.find((room) => room.id === savedRoom.id)
      const oldImages = LEGACY_ROOM_IMAGES[savedRoom.id] ?? []
      if (defaultRoom && (oldImages.includes(savedRoom.image) || savedRoom.image.startsWith('https://images.unsplash.com/'))) {
        return { ...savedRoom, image: defaultRoom.image, gallery: defaultRoom.gallery }
      }
      // Bring the new galleries to existing browser-stored demo rooms as well.
      if (defaultRoom && !savedRoom.gallery) {
        return { ...savedRoom, gallery: defaultRoom.gallery }
      }
      return savedRoom
    })
    if (JSON.stringify(savedRooms) !== JSON.stringify(migratedRooms)) saveRooms(migratedRooms)
  } catch {
    saveRooms(ROOMS)
  }
}

export function getBookings(): Booking[] {
  if (typeof window === 'undefined') return []
  const raw = localStorage.getItem(BOOKINGS_KEY)
  return raw ? JSON.parse(raw) : []
}

export function saveBookings(bookings: Booking[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
}

export function addBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Booking {
  const bookings = getBookings()
  const newBooking: Booking = {
    ...booking,
    id: `bk-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  saveBookings([...bookings, newBooking])
  return newBooking
}

export function updateBookingStatus(id: string, status: Booking['status']) {
  const bookings = getBookings()
  saveBookings(bookings.map((booking) => booking.id === id ? { ...booking, status } : booking))
}

export function deleteBooking(id: string) {
  saveBookings(getBookings().filter((booking) => booking.id !== id))
}
