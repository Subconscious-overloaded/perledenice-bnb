'use client'

import { useState, useEffect } from 'react'
import { getBookings, updateBookingStatus, deleteBooking } from '@/lib/storage'
import type { Booking } from '@/lib/types'
import { Calendar, DollarSign } from 'lucide-react'
import { useI18n, LANG_LOCALES } from '@/lib/i18n'

const STATUS_COLORS: Record<Booking['status'], string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const { t, money, lang } = useI18n()

  const statusLabel = (status: Booking['status']) =>
    status === 'pending' ? t('admin.stPending') : status === 'confirmed' ? t('admin.stConfirmed') : t('admin.stCancelled')

  useEffect(() => {
    setBookings(getBookings())
    setLoading(false)
  }, [])

  const handleStatus = (id: string, status: Booking['status']) => {
    updateBookingStatus(id, status)
    setBookings(getBookings())
  }

  const handleDelete = (id: string) => {
    if (window.confirm(t('admin.deleteConfirm'))) {
      deleteBooking(id)
      setBookings(getBookings())
    }
  }

  if (loading) return <div className="py-10 text-center text-slate-500">{t('admin.loading')}</div>

  const totalRevenue = bookings
    .filter((booking) => booking.status === 'confirmed')
    .reduce((sum, booking) => sum + booking.total, 0)

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold">{t('admin.title')}</h1>
          <p className="text-slate-600">{t('admin.sub')}</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            <DollarSign className="h-4 w-4 text-warm-500" />
            <span className="font-semibold">{money(totalRevenue)}</span>
          </div>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">{t('admin.colGuest')}</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">{t('admin.colRoom')}</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">{t('admin.colDates')}</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">{t('admin.colNights')}</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">{t('admin.colTotal')}</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">{t('admin.colStatus')}</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">{t('admin.colActions')}</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">{t('admin.noBookings')}</td></tr>
            ) : bookings.slice().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((booking) => (
              <tr key={booking.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3"><div className="font-medium">{booking.guestName}</div><div className="text-xs text-slate-500">{booking.guestEmail}</div></td>
                <td className="px-4 py-3"><div>{booking.roomTitle}</div>{(booking.breakfastGuests ?? 0) > 0 && <div className="mt-1 text-xs text-[#75533b]">{t('admin.breakfastLine', { n: booking.breakfastGuests ?? 0, m: booking.nights, plural: (booking.breakfastGuests ?? 0) === 1 ? '' : 's', morningLabel: booking.nights === 1 ? t('book.morningOne') : t('book.morningMany') })}</div>}</td>
                <td className="px-4 py-3 text-sm"><div>{new Date(booking.checkIn).toLocaleDateString(LANG_LOCALES[lang])}</div><div className="text-xs text-slate-500">{new Date(booking.checkOut).toLocaleDateString(LANG_LOCALES[lang])}</div></td>
                <td className="px-4 py-3">{booking.nights}</td>
                <td className="px-4 py-3 font-semibold">{money(booking.total)}</td>
                <td className="px-4 py-3"><span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${STATUS_COLORS[booking.status]}`}>{statusLabel(booking.status)}</span></td>
                <td className="flex gap-2 px-4 py-3">
                  {booking.status !== 'confirmed' && <button onClick={() => handleStatus(booking.id, 'confirmed')} className="text-xs font-medium text-green-600 hover:underline">{t('admin.confirm')}</button>}
                  {booking.status !== 'cancelled' && <button onClick={() => handleStatus(booking.id, 'cancelled')} className="text-xs font-medium text-red-600 hover:underline">{t('admin.cancel')}</button>}
                  <button onClick={() => handleDelete(booking.id)} className="text-xs font-medium text-slate-500 underline hover:text-slate-800">{t('admin.delete')}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-400"><Calendar className="h-3 w-3" />{t('admin.note')}</p>
    </div>
  )
}