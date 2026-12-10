'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getRooms, initRooms } from '@/lib/storage'
import RoomCard from '@/components/RoomCard'
import Navbar from '@/components/Navbar'
import QRCode from '@/components/QRCode'
import ExperienceRequestForm from '@/components/ExperienceRequestForm'
import { ArrowRight, BedDouble, CarFront, Coffee, Gem, MapPin, PartyPopper, ShoppingBag, Sparkles, Utensils, Wifi } from 'lucide-react'
import { VILLA_IMAGES } from '@/lib/mockData'

const experiences = [
  { title: 'Poolside, all day', caption: 'A quiet dip and a long afternoon in the sun.', image: VILLA_IMAGES.pool, alt: 'Riviera-inspired pool in warm afternoon light' },
  { title: 'A little magic after sunset', caption: 'The garden glows as the evening settles in.', image: VILLA_IMAGES.poolEvening, alt: 'Pool and garden illuminated in the evening' },
  { title: 'Breakfast among the flowers', caption: 'A slow start to the day, served in the garden.', image: VILLA_IMAGES.gardenBreakfast, alt: 'Breakfast table in a flower-filled garden' },
  { title: 'Tea in the garden', caption: 'A graceful pause for tea, pastries and conversation.', image: VILLA_IMAGES.teaParty, alt: 'Elegant garden tea party setting' },
  { title: 'Dinner for two', caption: 'A candlelit dinner concept for a special evening.', image: VILLA_IMAGES.romanticDinner, alt: 'Romantic candlelit dinner in a garden' },
  { title: 'A moment to unwind', caption: 'A spa-inspired retreat for your Riviera escape.', image: VILLA_IMAGES.spa, alt: 'Spa and jacuzzi concept surrounded by greenery' },
]

const littlePleasures = [
  { icon: Coffee, title: 'Breakfast, the Nice way', text: 'A sample breakfast concept at €9.99 per person, available to request with your stay.', note: '€9.99 / person · advance request' },
  { icon: Utensils, title: 'Dinner with your hosts', text: 'A future Provençal-inspired table, with local flavours and stories from the neighbourhood.', note: 'Concept · by request' },
  { icon: CarFront, title: 'A smoother arrival', text: 'Airport transfer is a possible future extra for guests arriving in Nice.', note: 'Future service idea' },
  { icon: ShoppingBag, title: 'The little pearl boutique', text: 'Local crafts, small gifts and keepsakes inspired by the Riviera.', note: 'A project idea' },
]

export default function Home() {
  const [rooms, setRooms] = useState<ReturnType<typeof getRooms>>([])

  useEffect(() => {
    initRooms()
    setRooms(getRooms())
  }, [])

  return (
    <div className="min-h-screen bg-[#fffdf9] text-slate-800">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-[#102c3c] text-white">
          <div className="absolute inset-0 -z-20"><img src={VILLA_IMAGES.exterior} alt="" className="h-full w-full object-cover object-center" fetchPriority="high" /></div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102c3c]/90 via-[#102c3c]/55 to-[#102c3c]/15" />
          <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-20 sm:px-8 lg:min-h-[700px]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"><MapPin className="h-4 w-4 text-amber-200" /> Nice, French Riviera</span>
              <p className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-100"><Gem className="h-4 w-4" /> A little pearl on the Riviera</p>
              <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.08] sm:text-6xl lg:text-7xl">Your own little <span className="italic text-amber-100">Nice</span> escape.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">Slow mornings, sea-breeze afternoons and a warm welcome beneath the palms. Make yourself at home at Perledenice.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/rooms" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f2d9bd] px-7 py-3.5 font-semibold text-[#183748] transition hover:bg-white">Find your stay <ArrowRight className="h-4 w-4" /></Link><a href="#sejour" className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">Imagine your séjour</a></div>
              <p className="mt-8 max-w-lg text-sm leading-6 text-white/80">A future guesthouse concept — explore the rooms, garden and little experiences we dream of creating.</p>
            </div>
          </div>
        </section>

        <section id="sejour" className="px-5 py-20 sm:px-8"><div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2"><div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#eee5d9]"><img src={VILLA_IMAGES.pool} alt="Riviera-inspired garden pool" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute bottom-4 left-4 rounded-2xl border border-white/50 bg-white/90 px-5 py-4 shadow-lg backdrop-blur"><p className="font-serif text-lg text-[#183748]">Un séjour à votre rythme</p><p className="mt-1 text-xs text-slate-600">A little rest, a little discovery</p></div></div><div><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Gem className="h-4 w-4" /> The Perledenice feeling</p><h2 className="mt-4 font-serif text-3xl leading-tight text-[#183748] sm:text-4xl">More than a place to sleep. A little way to live Nice.</h2><p className="mt-5 leading-7 text-slate-600">Picture an easy arrival, a welcoming room and unhurried days between the old town and the sea. Perledenice is a future guesthouse concept, shaped around the small details that make a stay feel personal.</p><Link href="/rooms" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#75533b] hover:underline">Explore the rooms <ArrowRight className="h-4 w-4" /></Link></div></div></section>

        <section className="bg-[#f7f1e9] px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto max-w-6xl"><div className="mb-8 max-w-2xl"><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Sparkles className="h-4 w-4" /> Little pleasures, big memories</p><h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">The extras that make a séjour yours.</h2><p className="mt-3 text-slate-600">These services are ideas for the future property. Prices and availability are illustrative and must be confirmed by the host.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{littlePleasures.map(({ icon: Icon, title, text, note }) => <article key={title} className="flex flex-col rounded-2xl border border-[#eee5d9] bg-[#fffdf9] p-6 shadow-sm"><span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#f2d9bd]/50 text-[#75533b]"><Icon className="h-5 w-5" /></span><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a97950]">{note}</p><h3 className="mt-2 font-serif text-xl text-[#183748]">{title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{text}</p></article>)}</div><Link href="#plan-your-moment" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#183748] px-6 py-3 text-sm font-semibold text-white">Plan breakfast or an event <ArrowRight className="h-4 w-4" /></Link></div></section>

        <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 sm:grid-cols-3 sm:px-8">{[{ icon: MapPin, title: 'A lovely location', text: 'A Riviera-inspired base for sea views, old-town strolls and discovering Nice.' }, { icon: BedDouble, title: 'Room to unwind', text: 'Sample stays for a romantic weekend, a family trip or a longer escape.' }, { icon: Wifi, title: 'Easy comforts', text: 'Thoughtful amenities and a warm welcome are part of the future vision.' }].map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-[#eee5d9] bg-white p-6 shadow-sm"><Icon className="mb-4 h-6 w-6 text-[#a97950]" /><h2 className="font-serif text-xl text-[#183748]">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</section>

        <section className="bg-[#f7f1e9] px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto max-w-6xl"><div className="mb-8"><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Sparkles className="h-4 w-4" /> A glimpse of the villa</p><h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">From golden mornings to garden evenings.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Explore the rooms and experiences imagined for Perledenice. These are concept images, not a guarantee of current facilities.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{experiences.map((item) => <article key={item.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm"><div className="h-64 overflow-hidden"><img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div><div className="p-5"><h3 className="font-serif text-xl text-[#183748]">{item.title}</h3><p className="mt-1 text-sm text-slate-600">{item.caption}</p></div></article>)}</div></div></section>

        <section className="px-5 py-20 sm:px-8"><div className="mx-auto max-w-6xl"><div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]">Stay awhile</p><h2 className="mt-2 font-serif text-3xl text-[#183748] sm:text-4xl">Find your room</h2><p className="mt-2 text-slate-600">Sample room concepts for your future Nice escape.</p></div><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{rooms.map((room) => <RoomCard key={room.id} room={room} />)}</div></div></section>

        <section className="px-5 pb-16 sm:px-8"><div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#183748] p-8 text-white sm:flex-row sm:items-center sm:p-12"><div><p className="flex items-center gap-2 text-sm text-[#f2d9bd]"><Gem className="h-4 w-4" /> Your Riviera story starts here</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">A little more sunshine?</h2><p className="mt-2 max-w-xl text-white/75">Explore a sample room and imagine your dates for the future stay.</p></div><Link href="/rooms" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f2d9bd] px-6 py-3 font-semibold text-[#183748] transition hover:bg-white">See our rooms <ArrowRight className="h-4 w-4" /></Link></div></section>

        <ExperienceRequestForm />

        <section className="border-y border-[#eee5d9] bg-[#f7f1e9] px-5 py-16 sm:px-8"><div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto]"><div className="max-w-xl"><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Coffee className="h-4 w-4" /> Take the pearl with you</p><h2 className="mt-3 font-serif text-3xl text-[#183748]">Perledenice, in your pocket.</h2><p className="mt-3 leading-7 text-slate-600">Scan this code with your phone camera to open the website and browse the room gallery on mobile.</p><p className="mt-3 text-xs leading-5 text-slate-500">Demo concept — imagery, prices, availability and services are illustrative only.</p></div><div className="w-full max-w-[280px] justify-self-center md:justify-self-end"><QRCode data="https://perledenice-bnb.vercel.app" size={220} /></div></div></section>
      </main>
      <footer className="border-t border-[#eee5d9] bg-white px-5 py-8 text-center text-sm text-slate-500"><p className="flex items-center justify-center gap-2 font-serif text-lg text-[#183748]"><Gem className="h-4 w-4 text-[#a97950]" /> Perledenice</p><p className="mt-2">A little pearl in Nice, France</p><p className="mt-2 text-xs">Future guesthouse concept · all offers and amenities are illustrative.</p></footer>
    </div>
  )
}
