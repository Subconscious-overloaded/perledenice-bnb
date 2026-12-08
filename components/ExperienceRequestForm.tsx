'use client'

import { FormEvent, useState } from 'react'
import { CalendarDays, CheckCircle2, Coffee, Gem, PartyPopper, Users } from 'lucide-react'

type ExperienceRequest = {
  id: string
  experience: string
  date: string
  guests: number
  email: string
  message: string
  createdAt: string
}

const BREAKFAST_PRICE = 9.99

function todayLocal() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export default function ExperienceRequestForm() {
  const [experience, setExperience] = useState('breakfast')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('2')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [confirmation, setConfirmation] = useState('')

  const breakfastEstimate = (Number(guests) * BREAKFAST_PRICE).toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  })

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const request: ExperienceRequest = {
      id: `experience-${Date.now()}`,
      experience,
      date,
      guests: Number(guests),
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    }

    try {
      const existing = JSON.parse(localStorage.getItem('perledenice_experience_requests') || '[]') as ExperienceRequest[]
      localStorage.setItem('perledenice_experience_requests', JSON.stringify([...existing, request]))
      setConfirmation('Demo request saved on this device. It has not been sent to or received by a host.')
      setDate('')
      setEmail('')
      setMessage('')
    } catch {
      setConfirmation('This demo could not save the request in your browser. No reservation was made.')
    }
  }

  return (
    <section id="plan-your-moment" className="bg-[#fffdf9] px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Gem className="h-4 w-4" /> Make it a little special</p>
          <h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">Plan a moment to remember.</h2>
          <p className="mt-4 leading-7 text-slate-600">Add a breakfast to your imagined stay, or tell us about a garden celebration you have in mind. We’d love to make these experiences part of the future Perledenice.</p>

          <div className="mt-6 space-y-4">
            <article className="rounded-2xl border border-[#eee5d9] bg-[#f7f1e9] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#75533b]"><Coffee className="h-5 w-5" /></span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-serif text-xl text-[#183748]">Breakfast, ready for you</h3>
                    <span className="font-semibold text-[#75533b]">€9.99 / person</span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-600">A simple, sunny start to the day. Request it in advance when planning your stay. Demo price; final menu and price to be confirmed.</p>
                </div>
              </div>
            </article>
            <article className="rounded-2xl border border-[#eee5d9] bg-[#f7f1e9] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#75533b]"><PartyPopper className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-serif text-xl text-[#183748]">A garden gathering</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">Imagine a birthday brunch, a tiny celebration, or a relaxed evening under the lights. Garden access, capacity, dates, and arrangements would need host confirmation.</p>
                </div>
              </div>
            </article>
          </div>
        </div>

        <form onSubmit={submitRequest} className="rounded-3xl border border-[#eee5d9] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97950]">Demo experience planner</p>
          <h3 className="mt-2 font-serif text-2xl text-[#183748]">What would you like to plan?</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">This prototype saves a sample request only in this browser. It does not contact the property or create a real reservation.</p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="experience-type" className="mb-1 block text-sm font-medium text-slate-700">Experience</label>
              <select id="experience-type" className="input" value={experience} onChange={(event) => setExperience(event.target.value)}>
                <option value="breakfast">Breakfast — €9.99 per person</option>
                <option value="garden-event">Garden gathering / celebration — price to be discussed</option>
                <option value="host-dinner">Dinner with the hosts — concept, by request</option>
                <option value="airport-transfer">Airport transfer — concept, details to confirm</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="experience-date" className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-700"><CalendarDays className="h-4 w-4" /> Preferred date</label>
                <input id="experience-date" type="date" className="input" min={todayLocal()} value={date} onChange={(event) => setDate(event.target.value)} required />
              </div>
              <div>
                <label htmlFor="experience-guests" className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-700"><Users className="h-4 w-4" /> People</label>
                <input id="experience-guests" type="number" className="input" min="1" max="30" value={guests} onChange={(event) => setGuests(event.target.value)} required />
              </div>
            </div>
            {experience === 'breakfast' && Number(guests) > 0 && (
              <p className="rounded-lg bg-[#f7f1e9] px-4 py-3 text-sm text-[#75533b]">Estimated breakfast total: <strong>{breakfastEstimate}</strong> for {guests} {Number(guests) === 1 ? 'person' : 'people'}.</p>
            )}
            <div>
              <label htmlFor="experience-email" className="mb-1 block text-sm font-medium text-slate-700">Your email</label>
              <input id="experience-email" type="email" className="input" placeholder="you@example.com" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div>
              <label htmlFor="experience-message" className="mb-1 block text-sm font-medium text-slate-700">A note for your future host <span className="font-normal text-slate-500">(optional)</span></label>
              <textarea id="experience-message" className="input min-h-24 resize-y" maxLength={500} placeholder="Tell us what you’re celebrating or any details…" value={message} onChange={(event) => setMessage(event.target.value)} />
            </div>
            <button type="submit" className="btn-primary w-full py-3">Save demo request</button>
            {confirmation && <p role="status" className="flex items-start gap-2 rounded-lg border border-[#d7e8d8] bg-[#f1f8f1] p-3 text-sm text-[#345b39]"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />{confirmation}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
