'use client'

import { useState } from 'react'
import { Calendar, User, Mail, AlertCircle, CheckCircle2, Coffee, Gem } from 'lucide-react'
import { addBooking, getBookings } from '@/lib/storage'
import { getNightlyRate, getRoomRate, getSeasonLabel } from '@/lib/pricing'
import PaymentModal from './PaymentModal'
import { useI18n } from '@/lib/i18n'

type BookingFormProps = {
  room: {
    id: string
    title: string
    pricePerNight: number
    guests: number
  }
}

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
  const { t, money, date } = useI18n()

  const shortDate = (isoDate: string) => date(isoDate, { day: 'numeric', month: 'short' })
  const nightsLabel = (n: number) => (n === 1 ? t('book.nightOne', { n }) : t('book.nightsMany', { n }))
  const guestLabel = (n: number) => (n === 1 ? t('book.guestOne', { n }) : t('book.guestMany', { n }))
  const morningLabel = (n: number) => (n === 1 ? t('book.morningOne') : t('book.morningMany'))

  const nights = checkIn && checkOut && checkOut > checkIn ? nightsBetween(checkIn, checkOut) : 0
  const nightlyDates = checkIn && nights > 0 ? datesBetween(checkIn, nights) : []
  const nightlyRates = nightlyDates.map((d) => ({ date: d, ...getNightlyRate(room.id, d) }))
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
      setMessage({ type: 'error', text: t('book.errRequired') })
      return
    }
    if (checkIn < today || checkOut <= checkIn) {
      setMessage({ type: 'error', text: t('book.errDates') })
      return
    }
    if (Number(guests) > room.guests) {
      setMessage({ type: 'error', text: t('book.errGuests', { max: room.guests }) })
      return
    }
    if (breakfast && (Number(breakfastGuests) < 1 || Number(breakfastGuests) > Number(guests))) {
      setMessage({ type: 'error', text: t('book.errBreakfast') })
      return
    }
    if (!hasAvailability(room.id, checkIn, checkOut)) {
      setMessage({ type: 'error', text: t('book.errTaken') })
      return
    }
    setPaymentOpen(true)
  }

  const confirmBooking = () => {
    if (!hasAvailability(room.id, checkIn, checkOut)) {
      setPaymentOpen(false)
      setMessage({ type: 'error', text: t('book.errJustBooked') })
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
    setMessage({ type: 'success', text: t('book.success', { id: booking.id }) })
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
          <div><p className="text-sm font-semibold text-[#183748]">{t('book.ratePanelTitle')}</p><p className="mt-1 text-xs text-slate-600">{t('book.ratePanelRange', { min: money(range.min), max: money(range.max) })}</p></div>
          <Gem className="h-5 w-5 shrink-0 text-[#a97950]" />
        </div>
        <div className="mt-3 flex items-center gap-2" aria-label={t('book.rateKeyAria')}>
          <span className="text-[10px] text-slate-500">{t('book.lower')}</span>
          <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-green-600 via-yellow-400 via-orange-400 to-red-600" />
          <span className="text-[10px] text-slate-500">{t('book.higher')}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500"><span><i className="me-1 inline-block h-2 w-2 rounded-full bg-green-600" />{t('book.quiet')}</span><span><i className="me-1 inline-block h-2 w-2 rounded-full bg-yellow-500" />{t('book.shoulder')}</span><span><i className="me-1 inline-block h-2 w-2 rounded-full bg-orange-500" />{t('book.peak')}</span><span><i className="me-1 inline-block h-2 w-2 rounded-full bg-red-600" />{t('book.julAug')}</span></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="check-in" className="mb-1 block text-sm font-medium text-slate-700">{t('book.checkIn')} <Calendar className="ms-1 inline h-3 w-3" /></label>
            <input id="check-in" type="date" className="input" style={selectedRate ? { borderColor: selectedRate.color, boxShadow: `0 0 0 1px ${selectedRate.color}` } : undefined} value={checkIn} min={today} required onChange={(event) => handleCheckInChange(event.target.value)} />
            {selectedRate && <p className="mt-1 text-xs font-medium" style={{ color: selectedRate.color }}>{money(selectedRate.price)} · {t(selectedRate.demand)} · {t(getSeasonLabel(checkIn))}</p>}
          </div>
          <div>
            <label htmlFor="check-out" className="mb-1 block text-sm font-medium text-slate-700">{t('book.checkOut')} <Calendar className="ms-1 inline h-3 w-3" /></label>
            <input id="check-out" type="date" className="input" style={checkOut ? { borderColor: getNightlyRate(room.id, dayAfter(checkOut)).color } : undefined} value={checkOut} min={checkIn ? dayAfter(checkIn) : dayAfter(today)} required onChange={(event) => { setCheckOut(event.target.value); setMessage(null) }} />
            {checkOut && <p className="mt-1 text-xs text-slate-500">{t('book.checkoutNotCharged')}</p>}
          </div>
          <div>
            <label htmlFor="guests" className="mb-1 block text-sm font-medium text-slate-700">{t('book.guests')} <User className="ms-1 inline h-3 w-3" /></label>
            <select id="guests" className="input" value={guests} onChange={(event) => handleGuestsChange(event.target.value)}>{Array.from({ length: room.guests }, (_, index) => index + 1).map((count) => <option key={count} value={String(count)}>{guestLabel(count)}</option>)}</select>
          </div>
        </div>

        {checkIn && checkOut && <div className={`rounded-lg px-4 py-3 text-sm ${available ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`} role="status">{available ? t('book.available') : t('book.unavailable')}</div>}

        {nightlyRates.length > 0 && <div className="rounded-xl border border-[#eee5d9] bg-white p-4"><div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-semibold text-[#183748]">{t('book.dateByDate')}</h3><span className="text-xs text-slate-500">{nightsLabel(nights)}</span></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{nightlyRates.map((night) => <div key={night.date} className="rounded-lg border px-3 py-2" style={{ borderColor: `${night.color}55`, backgroundColor: night.background }}><p className="text-xs text-slate-600">{shortDate(night.date)}</p><p className="mt-0.5 font-semibold" style={{ color: night.color }}>{money(night.price)}</p><p className="text-[10px]" style={{ color: night.color }}>{t(night.demand)}</p></div>)}</div></div>}

        <fieldset className="rounded-xl border border-[#eee5d9] bg-[#fffdf9] p-4">
          <legend className="px-1 text-sm font-semibold text-slate-800">{t('book.breakfastLegend')}</legend>
          <label htmlFor="add-breakfast" className="flex cursor-pointer items-start gap-3"><input id="add-breakfast" type="checkbox" className="mt-1 h-4 w-4 accent-[#75533b]" checked={breakfast} onChange={(event) => setBreakfast(event.target.checked)} /><span className="flex-1"><span className="flex items-center gap-2 font-medium text-[#183748]"><Coffee className="h-4 w-4 text-[#a97950]" /> {t('book.breakfastAdd')}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{t('book.breakfastNote')}</span></span></label>
          {breakfast && <div className="mt-4 max-w-xs"><label htmlFor="breakfast-guests" className="mb-1 block text-sm font-medium text-slate-700">{t('book.breakfastHowMany')}</label><select id="breakfast-guests" className="input" value={breakfastGuests} onChange={(event) => setBreakfastGuests(event.target.value)}>{Array.from({ length: Number(guests) }, (_, index) => index + 1).map((count) => <option key={count} value={String(count)}>{guestLabel(count)}</option>)}</select></div>}
        </fieldset>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2"><div><label htmlFor="guest-name" className="mb-1 block text-sm font-medium text-slate-700">{t('book.fullName')} <User className="ms-1 inline h-3 w-3" /></label><input id="guest-name" type="text" className="input" placeholder="Jean Dupont" autoComplete="name" value={guestName} required onChange={(event) => setGuestName(event.target.value)} /></div><div><label htmlFor="guest-email" className="mb-1 block text-sm font-medium text-slate-700">{t('book.email')} <Mail className="ms-1 inline h-3 w-3" /></label><input id="guest-email" type="email" className="input" placeholder="jean@example.com" autoComplete="email" value={guestEmail} required onChange={(event) => setGuestEmail(event.target.value)} /></div></div>

        <div className="rounded-lg border border-warm-100 bg-warm-50 p-4">
          <div className="flex items-center justify-between text-sm"><span className="text-slate-600">{t('book.roomLine', { n: nights, nightsLabel: nights === 1 ? t('book.nightOne', { n: 1 }).replace('{n} ', '') : t('book.nightsMany', { n: 2 }).replace('{n} ', '') })}</span><span className="font-semibold">{money(roomTotal)}</span></div>
          {breakfast && <div className="mt-1 flex items-center justify-between text-sm"><span className="text-slate-600">{t('book.breakfastLine', { b: breakfastGuests, n: nights, morningsLabel: morningLabel(nights) })}</span><span className="font-semibold">{money(breakfastTotal)}</span></div>}
          <div className="mt-2 flex items-center justify-between border-t border-warm-200 pt-2"><span className="font-bold text-brand-600">{t('book.estimateTotal')}</span><span className="font-bold text-brand-600">{money(total)}</span></div>
          <p className="mt-1 text-xs text-slate-500">{t('book.estimateNote')}</p>
        </div>
        <button type="submit" disabled={!checkIn || !checkOut || !available} className="btn-primary w-full py-3 disabled:opacity-50">{t('book.submit')}</button>
      </form>
      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} onSuccess={confirmBooking} amount={total} />
    </div>
  )
}