import type { Room, Booking } from './types'

const ROOMS_KEY = 'perledenice_rooms'
const BOOKINGS_KEY = 'perledenice_bookings'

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
  if (!localStorage.getItem(ROOMS_KEY)) {
    const { ROOMS } = require('./mockData')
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
