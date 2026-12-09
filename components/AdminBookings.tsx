'use client'

import { useState, useEffect } from 'react'
import { getBookings, updateBookingStatus, deleteBooking } from '@/lib/storage'
import type { Booking } from '@/lib/types'
import { Calendar, DollarSign } from 'lucide-react'

const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

const STATUS_LABELS: Record<Booking['status'], string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
}

const STATUS_COLORS: Record<Booking['status'], string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setBookings(getBookings())
    setLoading(false)
  }, [])

  const handleStatus = (id: string, status: Booking['status']) => {
    updateBookingStatus(id, status)
    setBookings(getBookings())
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this booking?')) {
      deleteBooking(id)
      setBookings(getBookings())
    }
  }

  if (loading) return <div className="py-10 text-center text-slate-500">Loading…</div>

  const totalRevenue = bookings
    .filter((booking) => booking.status === 'confirmed')
    .reduce((sum, booking) => sum + booking.total, 0)

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-slate-600">Manage demo bookings for Perledenice B&amp;B</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            <DollarSign className="h-4 w-4 text-warm-500" />
            <span className="font-semibold">{currency.format(totalRevenue)}</span>
          </div>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Guest</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Room / extras</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Dates</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Nights</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Demo total</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Status</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">No bookings yet.</td></tr>
            ) : bookings.slice().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((booking) => (
              <tr key={booking.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3"><div className="font-medium">{booking.guestName}</div><div className="text-xs text-slate-500">{booking.guestEmail}</div></td>
                <td className="px-4 py-3"><div>{booking.roomTitle}</div>{(booking.breakfastGuests ?? 0) > 0 && <div className="mt-1 text-xs text-[#75533b]">Breakfast: {booking.breakfastGuests} guest{booking.breakfastGuests === 1 ? '' : 's'} × {booking.nights} {booking.nights === 1 ? 'morning' : 'mornings'}</div>}</td>
                <td className="px-4 py-3 text-sm"><div>{new Date(booking.checkIn).toLocaleDateString()}</div><div className="text-xs text-slate-500">{new Date(booking.checkOut).toLocaleDateString()}</div></td>
                <td className="px-4 py-3">{booking.nights}</td>
                <td className="px-4 py-3 font-semibold">{currency.format(booking.total)}</td>
                <td className="px-4 py-3"><span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${STATUS_COLORS[booking.status]}`}>{STATUS_LABELS[booking.status]}</span></td>
                <td className="flex gap-2 px-4 py-3">
                  {booking.status !== 'confirmed' && <button onClick={() => handleStatus(booking.id, 'confirmed')} className="text-xs font-medium text-green-600 hover:underline">Confirm</button>}
                  {booking.status !== 'cancelled' && <button onClick={() => handleStatus(booking.id, 'cancelled')} className="text-xs font-medium text-red-600 hover:underline">Cancel</button>}
                  <button onClick={() => handleDelete(booking.id)} className="text-xs font-medium text-slate-500 underline hover:text-slate-800">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-400"><Calendar className="h-3 w-3" />Demo bookings and totals are stored in this browser only. No real reservations or payments are processed.</p>
    </div>
  )
}
