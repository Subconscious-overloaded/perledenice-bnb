'use client'

import Link from 'next/link'
import type { SyntheticEvent } from 'react'
import type { Room } from '@/lib/types'
import { getRoomRate } from '@/lib/pricing'

const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const fallbackImage = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85'

export default function RoomCard({ room }: { room: Room }) {
  const showFallbackImage = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = fallbackImage
  }
  const rate = getRoomRate(room.id)

  return (
    <article className="card group">
      <div className="relative h-56 overflow-hidden bg-[#f7f1e9]"><img src={room.image} alt={`${room.title} — Perledenice concept image`} onError={showFallbackImage} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#102c3c]/60 via-transparent to-transparent" /><div className="absolute bottom-0 left-0 p-4"><span className="rounded-full border border-white/40 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">{room.type === 'apartment' ? 'Full apartment' : room.type === 'deluxe' ? 'Luxury suite' : 'Standard room'} · concept image</span></div></div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-3"><h3 className="font-serif text-xl font-semibold leading-tight text-[#183748]">{room.title}</h3><span className="whitespace-nowrap font-semibold text-[#75533b]">{currency.format(rate.min)}–{currency.format(rate.max)}<span className="text-xs font-normal"> / night*</span></span></div>
        <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-600">{room.description}</p>
        <div className="mb-4 flex items-center justify-between text-xs text-slate-500"><span>Up to {room.guests} guests</span><span>{room.size}</span></div>
        <Link href={`/rooms/${room.id}`} className="btn btn-primary w-full">View room &amp; seasonal rates</Link>
        <p className="mt-3 text-center text-[11px] text-slate-400">*Illustrative range; actual rate varies by date and demand.</p>
      </div>
    </article>
  )
}
