import Link from 'next/link'
import type { Room } from '@/lib/types'

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="card group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={room.image}
          alt={room.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute bottom-0 left-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
          <span className="text-sm font-semibold text-white">
            {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-lg font-bold leading-tight">{room.title}</h3>
          <span className="text-warm-600 font-semibold">${room.pricePerNight}/night</span>
        </div>
        <p className="text-sm text-slate-600 mb-3 line-clamp-2">{room.description}</p>
        <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-brand-500" />
            {room.guests} guests
          </span>
          <span className="flex items-center gap-1">
            {room.size}
          </span>
        </div>
        <Link
          href={`/rooms/${room.id}`}
          className="btn btn-primary w-full"
        >
          Book now
        </Link>
      </div>
    </article>
  )
}
