'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import ExperienceRequestForm from '@/components/ExperienceRequestForm'
import { ArrowDown, Flower2, Sparkles } from 'lucide-react'

const experienceIdeas = [
  {
    title: 'Candlelit garden evening',
    description: 'A golden-hour table dressed with candles, seasonal flowers, and a relaxed Riviera mood. Share your occasion and preferred date with the host.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85',
    alt: 'Warm candlelit outdoor celebration table with flowers',
    tag: 'An evening to remember',
  },
  {
    title: 'Flowers & tea in the garden',
    description: 'A gentle afternoon tea concept with delicate florals, pretty tableware, and time to celebrate with friends or family.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85',
    alt: 'Tea and coffee arranged for a relaxed garden gathering',
    tag: 'A little daytime magic',
  },
  {
    title: 'Poolside birthday brunch',
    description: 'Imagine a bright brunch beside the garden pool, with seasonal details and a leisurely start to the celebration.',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1400&q=85',
    alt: 'Outdoor garden party table set for a celebration',
    tag: 'Sunshine & celebration',
  },
]

export default function ExperiencesPage() {
  return (
    <div className="min-h-screen bg-[#fffdf9] text-slate-800">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-[#102c3c] text-white">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90"
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102c3c]/90 via-[#102c3c]/65 to-[#102c3c]/25" />
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-100"><Sparkles className="h-4 w-4" /> Little celebrations, Riviera style</p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-tight sm:text-6xl">Make a beautiful moment of it.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">From candlelit garden dinners to a flower-filled tea party, explore a few ideas for celebrating at Perledenice.</p>
            <Link href="#send-enquiry" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f2d9bd] px-6 py-3 font-semibold text-[#183748] hover:bg-white">Plan an occasion <ArrowDown className="h-4 w-4" /></Link>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-9 max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Flower2 className="h-4 w-4" /> A few lovely possibilities</p>
              <h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">Choose a mood. We’ll dream up the details.</h2>
              <p className="mt-4 leading-7 text-slate-600">These are inspiration concepts, not confirmed packages. Venue access, pool use, capacity, timings, prices, and availability all require approval from the property.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {experienceIdeas.map((idea) => (
                <article key={idea.title} className="overflow-hidden rounded-3xl border border-[#eee5d9] bg-white shadow-sm">
                  <div className="h-64 overflow-hidden bg-[#f7f1e9]"><img src={idea.image} alt={idea.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" /></div>
                  <div className="p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a97950]">{idea.tag}</p>
                    <h3 className="mt-2 font-serif text-2xl text-[#183748]">{idea.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{idea.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div id="send-enquiry"><ExperienceRequestForm /></div>
      </main>
      <footer className="border-t border-[#eee5d9] bg-white px-5 py-8 text-center text-sm text-slate-500">Perledenice · Nice, French Riviera</footer>
    </div>
  )
}
