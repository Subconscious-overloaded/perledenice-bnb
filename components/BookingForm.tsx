'use client'

import { useState } from 'react'
import { Calendar, User, Mail, AlertCircle, CheckCircle2 } from 'lucide-react'
import { addBooking } from '@/lib/storage'
import PaymentModal from './PaymentModal'

type BookingFormProps = {
  room: {
    id: string
    title: string
    pricePerNight: number
  }
}

export default function BookingForm({ room }: BookingFormProps) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('1')
  const [guestName, setGuestName] = useState('')
  const [guestEmail, setGuestEmail] = useState('')
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [paying, setPaying] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  )

  const nights =
    checkIn && checkOut
      ? Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
      : 0
  const total = nights * room.pricePerNight

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!checkIn || !checkOut || !guestName || !guestEmail) {
      setMessage({ type: 'error', text: 'Please fill in all fields.' })
      return
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setMessage({ type: 'error', text: 'Check-out must be after check-in.' })
      return
    }
    setPaymentOpen(true)
  }

  const confirmBooking = () => {
    const booking = addBooking({
      roomId: room.id,
      roomTitle: room.title,
      checkIn,
      checkOut,
      guests: Number(guests),
      nights,
      total,
      guestName,
      guestEmail,
      status: 'confirmed',
    })
    setMessage({
      type: 'success',
      text: `Booking confirmed! Reference: ${booking.id}`,
    })
    setCheckIn('')
    setCheckOut('')
    setGuests('1')
    setGuestName('')
    setGuestEmail('')
    setPaying(false)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {message && (
        <div
          className={`rounded-lg p-4 mb-6 text-sm ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
          role="alert"
        >
          {message.type === 'error' ? (
            <AlertCircle className="w-4 h-4 mr-2" />
          ) : (
            <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
          )}{' '}
          {message.text}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Check-in <Calendar className="w-3 h-3 inline ml-1" />
            </label>
            <input
              type="date"
              className="input"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Check-out <Calendar className="w-3 h-3 inline ml-1" />
            </label>
            <input
              type="date"
              className="input"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Guests <User className="w-3 h-3 inline ml-1" />
            </label>
            <select
              className="input"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              {[1, 2, 3, 4].map((g) => (
                <option key={g} value={String(g)}>
                  {g} guest{g > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Full name <User className="w-3 h-3 inline ml-1" />
            </label>
            <input
              type="text"
              className="input"
              placeholder="Jean Dupont"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email <Mail className="w-3 h-3 inline ml-1" />
            </label>
            <input
              type="email"
              className="input"
              placeholder="jean@example.com"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
            />
          </div>
        </div>
        <div className="bg-warm-50 rounded-lg p-4 border border-warm-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Room</span>
            <span className="font-semibold">{room.title}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-slate-600">Nights</span>
            <span className="font-semibold">{nights}</span>
          </div>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-warm-200">
            <span className="font-bold text-brand-600">Total</span>
            <span className="font-bold text-brand-600">${total}</span>
          </div>
        </div>
        <button
          type="submit"
          disabled={paying || !checkIn || !checkOut}
          className="w-full btn-primary py-3 disabled:opacity-50"
        >
          {paying ? 'Processing...' : 'Proceed to demo payment'}
        </button>
      </form>

      <PaymentModal
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onSuccess={confirmBooking}
        amount={total}
      />
    </div>
  )
}


