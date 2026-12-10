'use client'

import { useEffect, useState } from 'react'
import { getRooms, initRooms } from '@/lib/storage'
import RoomCard from '@/components/RoomCard'
import Navbar from '@/components/Navbar'
import { useI18n } from '@/lib/i18n'

export default function RoomsPage() {
  const [rooms, setRooms] = useState<ReturnType<typeof getRooms>>([])
  const { t } = useI18n()

  useEffect(() => {
    initRooms()
    setRooms(getRooms())
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold mb-8">{t('rooms.title')}</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}