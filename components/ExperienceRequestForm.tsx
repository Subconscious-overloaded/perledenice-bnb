'use client'

import { useState, type FormEvent } from 'react'
import { CalendarDays, CheckCircle2, Coffee, Gem, PartyPopper, Users } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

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
  { id: 'breakfast', unitKey: 'exp.unit.perPerson', price: 9.99 },
  { id: 'host-dinner', unitKey: 'exp.unit.perPerson', price: 45 },
  { id: 'tea-party', unitKey: 'exp.unit.perPerson', price: 18 },
  { id: 'airport-transfer', unitKey: 'exp.unit.perVehicle', price: 35 },
  { id: 'garden-event', unitKey: 'exp.unit.fromEvent', price: 250 },
]

function todayLocal() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export default function ExperienceRequestForm() {
  const [experience, setExperience] = useState('breakfast')
  const [venue, setVenue] = useState('garden')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('2')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const { t, money } = useI18n()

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
      setConfirmation(t('exp.confirmSaved'))
      setDate('')
      setEmail('')
      setMessage('')
    } catch {
      setConfirmation(t('exp.confirmFailed'))
    }
  }

  return (
    <section id="plan-your-moment" className="bg-[#fffdf9] px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Gem className="h-4 w-4" /> {t('exp.kicker')}</p>
          <h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">{t('exp.title')}</h2>
          <p className="mt-4 leading-7 text-slate-600">{t('exp.sub')}</p>
          <div className="mt-6 space-y-4">
            <article className="rounded-2xl border border-[#eee5d9] bg-[#f7f1e9] p-5"><div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#75533b]"><Coffee className="h-5 w-5" /></span><div><h3 className="font-serif text-xl text-[#183748]">{t('exp.c1t')}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{t('exp.c1x')}</p></div></div></article>
            <article className="rounded-2xl border border-[#eee5d9] bg-[#f7f1e9] p-5"><div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#75533b]"><PartyPopper className="h-5 w-5" /></span><div><h3 className="font-serif text-xl text-[#183748]">{t('exp.c2t')}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{t('exp.c2x')}</p></div></div></article>
            <div className="rounded-xl border border-[#e7d2bb] bg-white p-4 text-xs leading-5 text-slate-600">{t('exp.examples')}</div>
          </div>
        </div>

        <form onSubmit={submitRequest} className="rounded-3xl border border-[#eee5d9] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97950]">{t('exp.formKicker')}</p>
          <h3 className="mt-2 font-serif text-2xl text-[#183748]">{t('exp.formTitle')}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{t('exp.formSub')}</p>
          <div className="mt-6 space-y-4">
            <div><label htmlFor="experience-type" className="mb-1 block text-sm font-medium text-slate-700">{t('exp.occasion')}</label><select id="experience-type" className="input" value={experience} onChange={(event) => setExperience(event.target.value)}>{SERVICE_OPTIONS.map((service) => <option key={service.id} value={service.id}>{t(`exp.svc.${service.id}`)} · {money(service.price)} {t(service.unitKey)}</option>)}</select></div>
            {experience === 'garden-event' && <div><label htmlFor="event-venue" className="mb-1 block text-sm font-medium text-slate-700">{t('exp.setting')}</label><select id="event-venue" className="input" value={venue} onChange={(event) => setVenue(event.target.value)}><option value="garden">{t('exp.venue.garden')}</option><option value="poolside">{t('exp.venue.poolside')}</option><option value="either">{t('exp.venue.either')}</option></select></div>}
            <div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="experience-date" className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-700"><CalendarDays className="h-4 w-4" /> {t('exp.date')}</label><input id="experience-date" type="date" className="input" min={todayLocal()} value={date} onChange={(event) => setDate(event.target.value)} required /></div><div><label htmlFor="experience-guests" className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-700"><Users className="h-4 w-4" /> {t('exp.people')}</label><input id="experience-guests" type="number" className="input" min="1" max="30" value={guests} onChange={(event) => setGuests(event.target.value)} required /></div></div>
            <div className="rounded-lg bg-[#f7f1e9] px-4 py-3 text-sm text-[#75533b]"><span className="font-semibold">{t('exp.estimateLabel')}</span> {experience === 'garden-event' ? t('exp.estimatePerEvent', { x: money(estimate) }) : t('exp.estimatePerUnit', { x: money(estimate), unit: t(selectedService.unitKey) })}{experience === 'garden-event' && <span className="mt-1 block text-xs">{t('exp.quoteNote')}</span>}</div>
            <div><label htmlFor="experience-email" className="mb-1 block text-sm font-medium text-slate-700">{t('exp.email')}</label><input id="experience-email" type="email" className="input" placeholder="you@example.com" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
            <div><label htmlFor="experience-message" className="mb-1 block text-sm font-medium text-slate-700">{t('exp.details')} <span className="font-normal text-slate-500">{t('exp.detailsOptional')}</span></label><textarea id="experience-message" className="input min-h-24 resize-y" maxLength={500} placeholder={t('exp.detailsPlaceholder')} value={message} onChange={(event) => setMessage(event.target.value)} /></div>
            <button type="submit" className="btn-primary w-full py-3">{t('exp.submit')}</button>
            {confirmation && <p role="status" className="flex items-start gap-2 rounded-lg border border-[#d7e8d8] bg-[#f1f8f1] p-3 text-sm text-[#345b39]"><CheckCircle2 className="h-4 w-4 shrink-0" />{confirmation}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}