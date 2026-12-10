'use client'

import { useState, type FormEvent } from 'react'
import { CalendarDays, CheckCircle2, Coffee, Gem, PartyPopper, Users } from 'lucide-react'

type ExperienceRequest = {
  id: string
  experience: string
  venue: string
  date: string
  guests: number
  email: string
  message: string
  createdAt: string
}

const SERVICE_OPTIONS = [
  { id: 'breakfast', label: 'Garden breakfast', unit: 'per person', price: 9.99 },
  { id: 'host-dinner', label: 'Dinner with the hosts', unit: 'per person', price: 45 },
  { id: 'tea-party', label: 'Garden tea moment', unit: 'per person', price: 18 },
  { id: 'airport-transfer', label: 'Airport transfer to Nice', unit: 'one way / vehicle', price: 35 },
  { id: 'garden-event', label: 'Private garden gathering', unit: 'starting from / event', price: 250 },
]

function todayLocal() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

export default function ExperienceRequestForm() {
  const [experience, setExperience] = useState('breakfast')
  const [venue, setVenue] = useState('garden')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('2')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const selectedService = SERVICE_OPTIONS.find((service) => service.id === experience) ?? SERVICE_OPTIONS[0]
  const estimate = selectedService.id === 'airport-transfer'
    ? selectedService.price
    : selectedService.id === 'garden-event'
      ? selectedService.price
      : Number(guests) * selectedService.price

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const request: ExperienceRequest = {
      id: `experience-${Date.now()}`,
      experience,
      venue: experience === 'garden-event' ? venue : 'not-applicable',
      date,
      guests: Number(guests),
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    }

    try {
      const existing = JSON.parse(localStorage.getItem('perledenice_experience_requests') || '[]') as ExperienceRequest[]
      localStorage.setItem('perledenice_experience_requests', JSON.stringify([...existing, request]))
      setConfirmation('Enquiry saved in this browser only. The property has not received it; nothing is reserved or charged.')
      setDate('')
      setEmail('')
      setMessage('')
    } catch {
      setConfirmation('This demo could not save the enquiry in your browser. No reservation was made.')
    }
  }

  return (
    <section id="plan-your-moment" className="bg-[#fffdf9] px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Gem className="h-4 w-4" /> Make it a little special</p>
          <h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">Plan a moment to remember.</h2>
          <p className="mt-4 leading-7 text-slate-600">Breakfast and experience prices are examples for the future guesthouse concept. Final menus, transport routes, event capacity, prices and availability must be confirmed by the host.</p>
          <div className="mt-6 space-y-4">
            <article className="rounded-2xl border border-[#eee5d9] bg-[#f7f1e9] p-5"><div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#75533b]"><Coffee className="h-5 w-5" /></span><div><h3 className="font-serif text-xl text-[#183748]">Breakfast among the flowers</h3><p className="mt-1 text-sm leading-6 text-slate-600">A relaxed garden breakfast concept, requestable in advance at a sample price of €9.99 per person.</p></div></div></article>
            <article className="rounded-2xl border border-[#eee5d9] bg-[#f7f1e9] p-5"><div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#75533b]"><PartyPopper className="h-5 w-5" /></span><div><h3 className="font-serif text-xl text-[#183748]">A garden gathering</h3><p className="mt-1 text-sm leading-6 text-slate-600">A small private gathering concept from €250 per event. Garden access, guest limit, setup, dates and final quote require host approval.</p></div></div></article>
            <div className="rounded-xl border border-[#e7d2bb] bg-white p-4 text-xs leading-5 text-slate-600"><strong className="text-[#183748]">Example service ideas:</strong> host dinner €45/person · garden tea €18/person · Nice airport transfer €35/vehicle one way. These are planning estimates, not confirmed offers.</div>
          </div>
        </div>

        <form onSubmit={submitRequest} className="rounded-3xl border border-[#eee5d9] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97950]">Experience enquiry</p>
          <h3 className="mt-2 font-serif text-2xl text-[#183748]">What would you like to plan?</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">This demo saves your sample enquiry in this browser only; it does not contact the property.</p>
          <div className="mt-6 space-y-4">
            <div><label htmlFor="experience-type" className="mb-1 block text-sm font-medium text-slate-700">Occasion or service</label><select id="experience-type" className="input" value={experience} onChange={(event) => setExperience(event.target.value)}>{SERVICE_OPTIONS.map((service) => <option key={service.id} value={service.id}>{service.label} · {currency.format(service.price)} {service.unit}</option>)}</select></div>
            {experience === 'garden-event' && <div><label htmlFor="event-venue" className="mb-1 block text-sm font-medium text-slate-700">Preferred setting</label><select id="event-venue" className="input" value={venue} onChange={(event) => setVenue(event.target.value)}><option value="garden">Garden</option><option value="poolside">Poolside (subject to approval)</option><option value="either">Either setting</option></select></div>}
            <div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="experience-date" className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-700"><CalendarDays className="h-4 w-4" /> Preferred date</label><input id="experience-date" type="date" className="input" min={todayLocal()} value={date} onChange={(event) => setDate(event.target.value)} required /></div><div><label htmlFor="experience-guests" className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-700"><Users className="h-4 w-4" /> People</label><input id="experience-guests" type="number" className="input" min="1" max="30" value={guests} onChange={(event) => setGuests(event.target.value)} required /></div></div>
            <div className="rounded-lg bg-[#f7f1e9] px-4 py-3 text-sm text-[#75533b]"><span className="font-semibold">Illustrative estimate:</span> {experience === 'garden-event' ? `from ${currency.format(estimate)} per event` : `${currency.format(estimate)} ${selectedService.unit}`}{experience === 'garden-event' && <span className="mt-1 block text-xs">Final quote depends on event details and host approval.</span>}</div>
            <div><label htmlFor="experience-email" className="mb-1 block text-sm font-medium text-slate-700">Your email</label><input id="experience-email" type="email" className="input" placeholder="you@example.com" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
            <div><label htmlFor="experience-message" className="mb-1 block text-sm font-medium text-slate-700">Details for the host <span className="font-normal text-slate-500">(optional)</span></label><textarea id="experience-message" className="input min-h-24 resize-y" maxLength={500} placeholder="Tell us what you’re planning or any details…" value={message} onChange={(event) => setMessage(event.target.value)} /></div>
            <button type="submit" className="btn-primary w-full py-3">Save demo enquiry</button>
            {confirmation && <p role="status" className="flex items-start gap-2 rounded-lg border border-[#d7e8d8] bg-[#f1f8f1] p-3 text-sm text-[#345b39]"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />{confirmation}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
