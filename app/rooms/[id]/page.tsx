'use client'

import Link from 'next/link'
import { useEffect, useState, type SyntheticEvent } from 'react'
import { getRooms, initRooms } from '@/lib/storage'
import Navbar from '@/components/Navbar'
import BookingForm from '@/components/BookingForm'
import { ChevronLeft } from 'lucide-react'
import type { Room } from '@/lib/types'
import { getRoomRate } from '@/lib/pricing'

const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const fallbackImage = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85'

export default function RoomDetail({ params }: { params: { id: string } }) {
  const [room, setRoom] = useState<Room | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [selectedImage, setSelectedImage] = useState('')

  useEffect(() => {
    initRooms()
    const selectedRoom = getRooms().find((item) => item.id === params.id) ?? null
    setRoom(selectedRoom)
    setSelectedImage(selectedRoom?.image ?? '')
    setLoaded(true)
  }, [params.id])

  const showFallbackImage = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = fallbackImage
  }

  if (!loaded) return <div className="min-h-screen bg-slate-50"><Navbar /><main className="mx-auto max-w-5xl px-4 py-16 text-center text-slate-600" role="status">Loading room details…</main></div>
  if (!room) return <div className="min-h-screen bg-slate-50"><Navbar /><main className="mx-auto max-w-2xl px-4 py-20 text-center"><h1 className="text-3xl font-bold text-slate-900">Room not found</h1><p className="mt-3 text-slate-600">This room may have been removed or the link may be incorrect.</p><Link href="/rooms" className="btn-primary mt-6">Browse sample rooms</Link></main></div>

  const gallery = Array.from(new Set([room.image, ...(room.gallery ?? [])]))
  const range = getRoomRate(room.id)
  const roomTitle = room.id === 'deluxe-1' ? 'Luxury Suite' : room.id === 'apartment-1' ? 'Full Apartment' : 'Standard Room'

  return (
    <div className="min-h-screen bg-[#fffdf9]">
      <Navbar />
      <section className="px-4 py-8 sm:px-6"><div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Link href="/rooms" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-[#75533b] hover:underline"><ChevronLeft className="h-4 w-4" /> All sample rooms</Link>
          <div className="relative h-[360px] overflow-hidden rounded-2xl bg-[#eee5d9] shadow-sm sm:h-[500px]"><img key={selectedImage} src={selectedImage || room.image} alt={`${room.title} interior concept`} onError={showFallbackImage} className="h-full w-full object-cover" /><span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-black/35 px-3 py-1.5 text-xs text-white backdrop-blur">Perledenice visual concept</span></div>
          {gallery.length > 1 && <div className="mt-3 grid grid-cols-4 gap-3">{gallery.map((image, index) => <button key={image} type="button" onClick={() => setSelectedImage(image)} aria-label={`Show ${room.title} photo ${index + 1}`} aria-pressed={selectedImage === image} className={`h-20 overflow-hidden rounded-xl border-2 transition sm:h-24 ${selectedImage === image ? 'border-[#a97950]' : 'border-transparent opacity-75 hover:opacity-100'}`}><img src={image} alt={`${room.title} view ${index + 1}`} onError={showFallbackImage} loading="lazy" className="h-full w-full object-cover" /></button>)}</div>}
          <p className="mt-3 text-xs leading-5 text-slate-500">Illustrative imagery for the future property concept. Photos and facilities may not represent an operating accommodation.</p>
        </div>
        <div className="space-y-6">
          <div><span className="inline-flex rounded-full bg-[#f2d9bd]/60 px-3 py-1 text-xs font-semibold text-[#75533b]">{roomTitle} · concept</span><h1 className="mt-3 font-serif text-3xl text-[#183748]">{room.title}</h1><p className="mt-2 leading-7 text-slate-600">{room.description}</p></div>
          <div className="grid grid-cols-2 gap-3 text-sm text-slate-600"><div className="rounded-xl border border-[#eee5d9] bg-white p-3">Up to {room.guests} guests</div><div className="rounded-xl border border-[#eee5d9] bg-white p-3">{room.size}</div><div className="rounded-xl border border-[#eee5d9] bg-white p-3">{room.bathrooms} bathroom{room.bathrooms === 1 ? '' : 's'}</div><div className="rounded-xl border border-[#eee5d9] bg-white p-3">{room.beds}</div></div>
          <div className="rounded-xl border border-[#eee5d9] bg-white p-4"><h2 className="mb-3 font-semibold text-[#183748]">Amenities (planned)</h2><ul className="grid grid-cols-2 gap-2 text-sm">{room.amenities.map((amenity) => <li key={amenity} className="flex items-center gap-2 text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-[#a97950]" />{amenity}</li>)}</ul></div>
          <div className="rounded-xl bg-[#183748] p-5 text-white"><p className="text-xs uppercase tracking-wider text-white/70">Illustrative nightly range</p><p className="mt-1 text-3xl font-semibold">{currency.format(range.min)}–{currency.format(range.max)}</p><p className="text-sm text-white/75">Seasonal sample rates · May–September peak</p></div>
          <div className="rounded-xl border border-[#eee5d9] bg-white p-5 shadow-sm"><h2 className="mb-1 font-serif text-xl text-[#183748]">Choose dates for a seasonal estimate</h2><p className="mb-4 text-xs leading-5 text-slate-500">Illustrative prices only; actual rates, availability and any stay conditions need host confirmation.</p><BookingForm room={room} /></div>
        </div>
      </div></section>
    </div>
  )
}
