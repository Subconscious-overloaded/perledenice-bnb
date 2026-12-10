'use client'

import { useState } from 'react'
import { Calendar, User, Mail, AlertCircle, CheckCircle2, Coffee, Gem } from 'lucide-react'
import { addBooking, getBookings } from '@/lib/storage'
import { getNightlyRate, getRoomRate, getSeasonLabel } from '@/lib/pricing'
import PaymentModal from './PaymentModal'

type BookingFormProps = {
  room: {
    id: string
    title: string
    pricePerNight: number
    guests: number
  }
}

const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const BREAKFAST_PRICE = 9.99

function localDateString(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function dayAfter(date: string) {
  if (!date) return localDateString(new Date())
  const [year, month, day] = date.split('-').map(Number)
  return localDateString(new Date(year, month - 1, day + 1))
}

function nightsBetween(start: string, end: string) {
  const [startYear, startMonth, startDay] = start.split('-').map(Number)
  const [endYear, endMonth, endDay] = end.split('-').map(Number)
  return (Date.UTC(endYear, endMonth - 1, endDay) - Date.UTC(startYear, startMonth - 1, startDay)) / 86400000
}

function datesBetween(start: string, nights: number) {
  const [year, month, day] = start.split('-').map(Number)
  return Array.from({ length: nights }, (_, index) => {
    const date = new Date(Date.UTC(year, month - 1, day + index))
    return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`
  })
}

function hasAvailability(roomId: string, checkIn: string, checkOut: string) {
  return !getBookings().some((booking) =>
    booking.roomId === roomId && booking.status !== 'cancelled' &&
    checkIn < booking.checkOut && checkOut > booking.checkIn
  )
}

function shortDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export default function BookingForm({ room }: BookingFormProps) {
  const today = localDateString(new Date())
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('1')
  const [breakfast, setBreakfast] = useState(false)
  const [breakfastGuests, setBreakfastGuests] = useState('1')
  const [guestName, setGuestName] = useState('')
  const [guestEmail, setGuestEmail] = useState('')
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const nights = checkIn && checkOut && checkOut > checkIn ? nightsBetween(checkIn, checkOut) : 0
  const nightlyDates = checkIn && nights > 0 ? datesBetween(checkIn, nights) : []
  const nightlyRates = nightlyDates.map((date) => ({ date, ...getNightlyRate(room.id, date) }))
  const roomTotal = nightlyRates.reduce((sum, night) => sum + night.price, 0)
  const breakfastTotal = breakfast ? nights * Number(breakfastGuests) * BREAKFAST_PRICE : 0
  const total = roomTotal + breakfastTotal
  const available = Boolean(checkIn && checkOut && hasAvailability(room.id, checkIn, checkOut))
  const range = getRoomRate(room.id)
  const selectedRate = checkIn ? getNightlyRate(room.id, checkIn) : null

  const handleCheckInChange = (value: string) => {
    setCheckIn(value)
    if (checkOut && value >= checkOut) setCheckOut('')
    setMessage(null)
  }

  const handleGuestsChange = (value: string) => {
    setGuests(value)
    if (Number(breakfastGuests) > Number(value)) setBreakfastGuests(value)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage(null)
    if (!checkIn || !checkOut || !guestName.trim() || !guestEmail.trim()) {
      setMessage({ type: 'error', text: 'Please complete all fields before continuing.' })
      return
    }
    if (checkIn < today || checkOut <= checkIn) {
      setMessage({ type: 'error', text: 'Choose a valid stay. Check-out must be at least one day after check-in.' })
      return
    }
    if (Number(guests) > room.guests) {
      setMessage({ type: 'error', text: `This room accommodates up to ${room.guests} guests.` })
      return
    }
    if (breakfast && (Number(breakfastGuests) < 1 || Number(breakfastGuests) > Number(guests))) {
      setMessage({ type: 'error', text: 'Choose how many of your guests would like breakfast.' })
      return
    }
    if (!hasAvailability(room.id, checkIn, checkOut)) {
      setMessage({ type: 'error', text: 'This room is already booked for some of those dates. Please choose another stay.' })
      return
    }
    setPaymentOpen(true)
  }

  const confirmBooking = () => {
    if (!hasAvailability(room.id, checkIn, checkOut)) {
      setPaymentOpen(false)
      setMessage({ type: 'error', text: 'Those dates were just booked. Please choose another stay.' })
      return
    }
    const booking = addBooking({
      roomId: room.id,
      roomTitle: room.title,
      checkIn,
      checkOut,
      guests: Number(guests),
      nights,
      total,
      breakfastGuests: breakfast ? Number(breakfastGuests) : 0,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      status: 'confirmed',
    })
    setPaymentOpen(false)
    setMessage({ type: 'success', text: `Demo booking confirmed! Reference: ${booking.id}. This reservation and payment are simulated.` })
    setCheckIn('')
    setCheckOut('')
    setGuests('1')
    setBreakfast(false)
    setBreakfastGuests('1')
    setGuestName('')
    setGuestEmail('')
  }

  return (
    <div className="mx-auto max-w-2xl">
      {message && <div className={`mb-6 flex items-start gap-2 rounded-lg border p-4 text-sm ${message.type === 'success' ? 'border-green-200 bg-green-50 text-green-800' : 'border-red-200 bg-red-50 text-red-800'}`} role="alert">{message.type === 'error' ? <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />}{message.text}</div>}

      <div className="mb-5 rounded-xl border border-[#eee5d9] bg-[#fffdf9] p-4">
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-sm font-semibold text-[#183748]">Seasonal sample rates</p><p className="mt-1 text-xs text-slate-600">{currency.format(range.min)}–{currency.format(range.max)} per night · summer peak May–September</p></div>
          <Gem className="h-5 w-5 shrink-0 text-[#a97950]" />
        </div>
        <div className="mt-3 flex items-center gap-2" aria-label="Rate colour key: green is cheapest, red is most expensive">
          <span className="text-[10px] text-slate-500">Lower</span>
          <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-green-600 via-yellow-400 via-orange-400 to-red-600" />
          <span className="text-[10px] text-slate-500">Higher</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-green-600" />Quieter</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-yellow-500" />Shoulder</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-orange-500" />Peak</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-red-600" />July–August</span></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="check-in" className="mb-1 block text-sm font-medium text-slate-700">Check-in <Calendar className="ml-1 inline h-3 w-3" /></label>
            <input id="check-in" type="date" className="input" style={selectedRate ? { borderColor: selectedRate.color, boxShadow: `0 0 0 1px ${selectedRate.color}` } : undefined} value={checkIn} min={today} required onChange={(event) => handleCheckInChange(event.target.value)} />
            {selectedRate && <p className="mt-1 text-xs font-medium" style={{ color: selectedRate.color }}>{currency.format(selectedRate.price)} · {selectedRate.demand} · {getSeasonLabel(checkIn)}</p>}
          </div>
          <div>
            <label htmlFor="check-out" className="mb-1 block text-sm font-medium text-slate-700">Check-out <Calendar className="ml-1 inline h-3 w-3" /></label>
            <input id="check-out" type="date" className="input" style={checkOut ? { borderColor: getNightlyRate(room.id, dayAfter(checkOut)).color } : undefined} value={checkOut} min={checkIn ? dayAfter(checkIn) : dayAfter(today)} required onChange={(event) => { setCheckOut(event.target.value); setMessage(null) }} />
            {checkOut && <p className="mt-1 text-xs text-slate-500">Checkout date is not charged as a night.</p>}
          </div>
          <div>
            <label htmlFor="guests" className="mb-1 block text-sm font-medium text-slate-700">Guests <User className="ml-1 inline h-3 w-3" /></label>
            <select id="guests" className="input" value={guests} onChange={(event) => handleGuestsChange(event.target.value)}>{Array.from({ length: room.guests }, (_, index) => index + 1).map((count) => <option key={count} value={String(count)}>{count} guest{count > 1 ? 's' : ''}</option>)}</select>
          </div>
        </div>

        {checkIn && checkOut && <div className={`rounded-lg px-4 py-3 text-sm ${available ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`} role="status">{available ? 'These dates are available in this demo.' : 'This room is already reserved for these dates. Please select other dates.'}</div>}

        {nightlyRates.length > 0 && <div className="rounded-xl border border-[#eee5d9] bg-white p-4"><div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-semibold text-[#183748]">Your date-by-date rate</h3><span className="text-xs text-slate-500">{nights} {nights === 1 ? 'night' : 'nights'}</span></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{nightlyRates.map((night) => <div key={night.date} className="rounded-lg border px-3 py-2" style={{ borderColor: `${night.color}55`, backgroundColor: night.background }}><p className="text-xs text-slate-600">{shortDate(night.date)}</p><p className="mt-0.5 font-semibold" style={{ color: night.color }}>{currency.format(night.price)}</p><p className="text-[10px]" style={{ color: night.color }}>{night.demand}</p></div>)}</div></div>}

        <fieldset className="rounded-xl border border-[#eee5d9] bg-[#fffdf9] p-4">
          <legend className="px-1 text-sm font-semibold text-slate-800">Make your mornings special</legend>
          <label htmlFor="add-breakfast" className="flex cursor-pointer items-start gap-3"><input id="add-breakfast" type="checkbox" className="mt-1 h-4 w-4 accent-[#75533b]" checked={breakfast} onChange={(event) => setBreakfast(event.target.checked)} /><span className="flex-1"><span className="flex items-center gap-2 font-medium text-[#183748]"><Coffee className="h-4 w-4 text-[#a97950]" /> Add breakfast — €9.99 per person, per morning</span><span className="mt-1 block text-xs leading-5 text-slate-500">Request breakfast in advance for your stay. Demo price; actual service and price require host confirmation.</span></span></label>
          {breakfast && <div className="mt-4 max-w-xs"><label htmlFor="breakfast-guests" className="mb-1 block text-sm font-medium text-slate-700">How many guests want breakfast?</label><select id="breakfast-guests" className="input" value={breakfastGuests} onChange={(event) => setBreakfastGuests(event.target.value)}>{Array.from({ length: Number(guests) }, (_, index) => index + 1).map((count) => <option key={count} value={String(count)}>{count} guest{count > 1 ? 's' : ''}</option>)}</select></div>}
        </fieldset>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2"><div><label htmlFor="guest-name" className="mb-1 block text-sm font-medium text-slate-700">Full name <User className="ml-1 inline h-3 w-3" /></label><input id="guest-name" type="text" className="input" placeholder="Jean Dupont" autoComplete="name" value={guestName} required onChange={(event) => setGuestName(event.target.value)} /></div><div><label htmlFor="guest-email" className="mb-1 block text-sm font-medium text-slate-700">Email <Mail className="ml-1 inline h-3 w-3" /></label><input id="guest-email" type="email" className="input" placeholder="jean@example.com" autoComplete="email" value={guestEmail} required onChange={(event) => setGuestEmail(event.target.value)} /></div></div>

        <div className="rounded-lg border border-warm-100 bg-warm-50 p-4">
          <div className="flex items-center justify-between text-sm"><span className="text-slate-600">Room · {nights} {nights === 1 ? 'night' : 'nights'}</span><span className="font-semibold">{currency.format(roomTotal)}</span></div>
          {breakfast && <div className="mt-1 flex items-center justify-between text-sm"><span className="text-slate-600">Breakfast · {breakfastGuests} × {nights} mornings</span><span className="font-semibold">{currency.format(breakfastTotal)}</span></div>}
          <div className="mt-2 flex items-center justify-between border-t border-warm-200 pt-2"><span className="font-bold text-brand-600">Estimated total</span><span className="font-bold text-brand-600">{currency.format(total)}</span></div>
          <p className="mt-1 text-xs text-slate-500">Illustrative seasonal estimate; final rates and availability need host confirmation. Demo checkout does not take payment.</p>
        </div>
        <button type="submit" disabled={!checkIn || !checkOut || !available} className="btn-primary w-full py-3 disabled:opacity-50">Continue to demo checkout</button>
      </form>
      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} onSuccess={confirmBooking} amount={total} />
    </div>
  )
}
