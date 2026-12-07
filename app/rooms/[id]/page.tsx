'use client'

import { notFound } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getRooms, initRooms } from '@/lib/storage'
import Navbar from '@/components/Navbar'
import BookingForm from '@/components/BookingForm'
import { ChevronRight } from 'lucide-react'
import type { Room } from '@/lib/types'

export default function RoomDetail({
  params,
}: {
  params: { id: string }
}) {
  const [room, setRoom] = useState<Room | undefined>()

  useEffect(() => {
    initRooms()
    setRoom(getRooms().find((r) => r.id === params.id))
  }, [params.id])

  if (!room) notFound()

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative h-64 rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
            <img
              src={room.image}
              alt={room.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <ChevronRight className="w-8 h-8 text-white/60" />
            </div>
          </div>

          {/* Details + Booking */}
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold">
                {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
              </span>
              <h1 className="text-2xl font-bold mt-1">{room.title}</h1>
              <p className="text-slate-600 mt-2">{room.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 bg-white">
                <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                  <span className="text-[10px] text-slate-500">{room.guests}</span>
                </span>
                Guests
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 bg-white">
                <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                  <span className="text-[10px] text-slate-500">{room.size}</span>
                </span>
                Size
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 bg-white">
                <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                  <span className="text-[10px] text-slate-500">{room.bathrooms}</span>
                </span>
                Bathrooms
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 bg-white">
                <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                  <span className="text-[10px] text-slate-500">{room.beds}</span>
                </span>
                Beds
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <h3 className="font-bold mb-3">Amenities</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {room.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-900 rounded-xl p-6 text-white">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold">${room.pricePerNight}</span>
                <span className="text-sm opacity-80">/ night</span>
              </div>
              <p className="text-sm opacity-70">Includes all taxes and fees.</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold mb-4">Book this room</h3>
              <BookingForm room={room} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
