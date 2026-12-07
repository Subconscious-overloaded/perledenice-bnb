'use client'

import { useState, useEffect } from 'react'
import { getBookings, updateBookingStatus, deleteBooking } from '@/lib/storage'
import type { Booking } from '@/lib/types'
import { Calendar, User, Mail, DollarSign, Trash2, Check, X } from 'lucide-react'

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
    .filter((b) => b.status === 'confirmed')
    .reduce((sum, b) => sum + b.total, 0)

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-slate-600">Manage bookings for Perledenice B&B</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm">
            <DollarSign className="w-4 h-4 text-warm-500" />
            <span className="font-semibold">${totalRevenue}</span>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Guest</th>
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Room</th>
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Dates</th>
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Nights</th>
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Total</th>
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                  No bookings yet.
                </td>
              </tr>
            ) : (
              bookings
                .slice()
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((b) => (
                  <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="font-medium">{b.guestName}</div>
                      <div className="text-xs text-slate-500">{b.guestEmail}</div>
                    </td>
                    <td className="px-4 py-3">{b.roomTitle}</td>
                    <td className="px-4 py-3 text-sm">
                      <div>{new Date(b.checkIn).toLocaleDateString()}</div>
                      <div className="text-xs text-slate-500">{new Date(b.checkOut).toLocaleDateString()}</div>
                    </td>
                    <td className="px-4 py-3">{b.nights}</td>
                    <td className="px-4 py-3 font-semibold">${b.total}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${STATUS_COLORS[b.status]}`}>
                        {STATUS_LABELS[b.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      {b.status !== 'confirmed' && (
                        <button
                          onClick={() => handleStatus(b.id, 'confirmed')}
                          className="text-xs font-medium text-green-600 hover:underline"
                        >
                          Confirm
                        </button>
                      )}
                      {b.status !== 'cancelled' && (
                        <button
                          onClick={() => handleStatus(b.id, 'cancelled')}
                          className="text-xs font-medium text-red-600 hover:underline"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="text-xs font-medium text-slate-500 hover:text-slate-800 underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-xs text-slate-400 text-center">
        Demo data is stored in your browser (localStorage). Clear site data to reset.
      </p>
    </div>
  )
}
