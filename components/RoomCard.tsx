import Link from 'next/link'
import type { SyntheticEvent } from 'react'
import type { Room } from '@/lib/types'

const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const fallbackImage = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85'

export default function RoomCard({ room }: { room: Room }) {
  const showFallbackImage = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = fallbackImage
  }

  return (
    <article className="card group">
      <div className="relative h-48 overflow-hidden bg-[#f7f1e9]">
        <img src={room.image} alt={room.title} onError={showFallbackImage} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/70 to-transparent p-3">
          <span className="text-sm font-semibold text-white">{room.type.charAt(0).toUpperCase() + room.type.slice(1)}</span>
        </div>
      </div>
      <div className="p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-tight">{room.title}</h3>
          <span className="whitespace-nowrap font-semibold text-warm-600">{currency.format(room.pricePerNight)}<span className="text-xs"> / night</span></span>
        </div>
        <p className="mb-3 line-clamp-2 text-sm text-slate-600">{room.description}</p>
        <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-brand-500" />Up to {room.guests} guests</span>
          <span>{room.size}</span>
        </div>
        <Link href={`/rooms/${room.id}`} className="btn btn-primary w-full">Check dates &amp; book</Link>
      </div>
    </article>
  )
}
