import type { Room, Booking } from './types'
import { ROOMS } from './mockData'

const ROOMS_KEY = 'perledenice_rooms'
const BOOKINGS_KEY = 'perledenice_bookings'

// Known previous defaults are migrated when the app's room photos change.
// Unknown image URLs are preserved so user-customized room images survive.
const LEGACY_ROOM_IMAGES: Record<string, string[]> = {
  'standard-1': [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80&fit=crop',
    '/room-deluxe.png',
  ],
  'deluxe-1': [
    'https://images.unsplash.com/photo-1578672388567-73bb59068962?w=800&q=80&fit=crop',
    '/room-deluxe.png',
  ],
  'apartment-1': [
    'https://images.unsplash.com/photo-1502672260266-1c1ef1d7737f?w=800&q=80&fit=crop',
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
      const legacyImages = LEGACY_ROOM_IMAGES[savedRoom.id]
      if (defaultRoom && legacyImages?.includes(savedRoom.image)) {
        return { ...savedRoom, image: defaultRoom.image }
      }
      return savedRoom
    })
    if (JSON.stringify(savedRooms) !== JSON.stringify(migratedRooms)) {
      saveRooms(migratedRooms)
    }
  } catch {
    // Recover gracefully if the demo's cached room data is malformed.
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
  const updated = bookings.map((b) =>
    b.id === id ? { ...b, status } : b
  )
  saveBookings(updated)
}

export function deleteBooking(id: string) {
  const bookings = getBookings()
  saveBookings(bookings.filter((b) => b.id !== id))
}
