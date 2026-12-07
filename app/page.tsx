'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getRooms, initRooms } from '@/lib/storage'
import RoomCard from '@/components/RoomCard'
import Navbar from '@/components/Navbar'
import QRCode from '@/components/QRCode'
import { MapPin, BedDouble, Wifi } from 'lucide-react'

export default function Home() {
  const [rooms, setRooms] = useState<ReturnType<typeof getRooms>>([])

  useEffect(() => {
    initRooms()
    setRooms(getRooms())
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-brand-900 text-white py-20 md:py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80')] bg-cover bg-center opacity-40" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-warm-500/20 text-warm-200 text-xs font-semibold tracking-wide mb-4">
            Nice, France
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Welcome to Perledenice
          </h1>
          <p className="text-lg md:text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
            A charming bed &amp; breakfast in the heart of Nice. Comfortable rooms,
            Mediterranean views, and warm hospitality.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/rooms" className="btn-primary px-8 py-3 text-lg">
              Explore rooms
            </Link>
            <Link href="/admin" className="btn-outline px-8 py-3 text-lg border-white/30 hover:bg-white/10">
              Admin
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[{
            icon: MapPin,
            title: 'Ideal location',
            text: 'Steps from the Promenade des Anglais and Old Nice.',
          }, {
            icon: BedDouble,
            title: 'Comfortable rooms',
            text: 'Standard, Deluxe, and Apartment options for every stay.',
          }, {
            icon: Wifi,
            title: 'Free Wi-Fi',
            text: 'High-speed internet in every room and common area.',
          }].map((f, i) => (
            <div key={i} className="p-6 rounded-xl bg-white border border-slate-200">
              <f.icon className="w-6 h-6 text-brand-600 mb-3" />
              <h3 className="font-bold text-slate-900">{f.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rooms preview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Our rooms</h2>
              <p className="text-slate-600">Choose your perfect stay</p>
            </div>
            <Link href="/rooms" className="text-sm font-semibold text-brand-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* QR Code access */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-2">Access on your phone</h2>
          <p className="text-slate-600 mb-6">Scan to open Perledenice B&B on mobile</p>
          <QRCode data="https://perledenice-bnb.vercel.app" size={200} />
        </div>
      </section>

      <footer className="py-10 border-t border-slate-200 bg-white px-4 text-center text-sm text-slate-500">
        Perledenice B&B &nbsp;·&nbsp; Nice, France &nbsp;·&nbsp; Demo project
      </footer>
    </div>
  )
}
