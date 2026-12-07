'use client'

import Link from 'next/link'
import { useEffect, useState, type SyntheticEvent } from 'react'
import { getRooms, initRooms } from '@/lib/storage'
import Navbar from '@/components/Navbar'
import BookingForm from '@/components/BookingForm'
import { ChevronLeft } from 'lucide-react'
import type { Room } from '@/lib/types'

const fallbackImage = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85'

export default function RoomDetail({ params }: { params: { id: string } }) {
  const [room, setRoom] = useState<Room | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    initRooms()
    setRoom(getRooms().find((item) => item.id === params.id) ?? null)
    setLoaded(true)
  }, [params.id])

  const showFallbackImage = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = fallbackImage
  }

  if (!loaded) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-16 text-center text-slate-600" role="status">
          Loading room details…
        </main>
      </div>
    )
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Room not found</h1>
          <p className="mt-3 text-slate-600">This room may have been removed or the link may be incorrect.</p>
          <Link href="/rooms" className="btn-primary mt-6">Browse available rooms</Link>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="px-4 py-8">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          <div>
            <Link href="/rooms" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
              <ChevronLeft className="h-4 w-4" /> All rooms
            </Link>
            <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              <img src={room.image} alt={room.title} onError={showFallbackImage} className="h-full w-full object-cover" />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <span className="inline-flex rounded-full bg-brand-100 px-2 py-1 text-xs font-semibold text-brand-700">
                {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
              </span>
              <h1 className="mt-1 text-2xl font-bold">{room.title}</h1>
              <p className="mt-2 text-slate-600">{room.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="rounded-lg border border-slate-200 bg-white p-3">Up to {room.guests} guests</div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">{room.size}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">{room.bathrooms} bathroom{room.bathrooms === 1 ? '' : 's'}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">{room.beds}</div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="mb-3 font-bold">Amenities</h2>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2 text-slate-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />{amenity}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-brand-900 p-6 text-white">
              <p className="text-3xl font-bold">€{room.pricePerNight}</p>
              <p className="text-sm opacity-80">per night · taxes included</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-bold">Book this room</h2>
              <BookingForm room={room} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
