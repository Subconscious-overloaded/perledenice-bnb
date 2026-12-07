'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getRooms, initRooms } from '@/lib/storage'
import RoomCard from '@/components/RoomCard'
import Navbar from '@/components/Navbar'
import QRCode from '@/components/QRCode'
import { ArrowRight, BedDouble, CarFront, Coffee, Gem, MapPin, ShoppingBag, Sparkles, Utensils, Wifi } from 'lucide-react'

const rivieraMoments = [
  {
    title: 'The blue of the Bay',
    caption: 'Follow the curve of the Promenade des Anglais.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85',
    alt: 'Bright Mediterranean coastline and blue water on the French Riviera',
  },
  {
    title: 'Old Nice, golden hour',
    caption: 'Lose yourself in warm colours and little streets.',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85',
    alt: 'Colourful buildings along the Mediterranean coast',
  },
  {
    title: 'A slower kind of morning',
    caption: 'A terrace, a coffee, and nowhere else to be.',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85',
    alt: 'Sunlit Mediterranean beach and turquoise water',
  },
]

const littlePleasures = [
  {
    icon: Coffee,
    title: 'Breakfast, the Nice way',
    text: 'Imagine fresh bread, seasonal fruit, coffee, and a slow start to the day. Breakfast offering and availability to be confirmed.',
    note: 'A morning ritual',
  },
  {
    icon: Utensils,
    title: 'Dinner with your hosts',
    text: 'A convivial Provençal-inspired table, local flavours, and stories from the neighbourhood. Offered by arrangement, subject to availability.',
    note: 'By request',
  },
  {
    icon: CarFront,
    title: 'A smoother arrival',
    text: 'Need a hand getting from the airport? Ask us about a possible transfer. Route, price, and availability must be confirmed before travel.',
    note: 'Ask before arrival',
  },
  {
    icon: ShoppingBag,
    title: 'The little pearl boutique',
    text: 'A future collection of thoughtful Riviera finds: local crafts, small gifts, and keepsakes to bring a little Nice home.',
    note: 'A project idea',
  },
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
          <div className="absolute inset-0 -z-20">
            <img
              src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2200&q=90"
              alt=""
              className="h-full w-full object-cover object-center"
              fetchPriority="high"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102c3c]/90 via-[#102c3c]/60 to-[#102c3c]/15" />
          <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-20 sm:px-8 lg:min-h-[700px]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
                <MapPin className="h-4 w-4 text-amber-200" /> Nice, French Riviera
              </span>
              <p className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-100">
                <Gem className="h-4 w-4" /> A little pearl on the Riviera
              </p>
              <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.08] sm:text-6xl lg:text-7xl">
                Your own little <span className="italic text-amber-100">Nice</span> escape.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">
                Slow mornings, sea-breeze afternoons, and a warm welcome in the heart of the Côte d’Azur. Make yourself at home at Perledenice.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/rooms" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f2d9bd] px-7 py-3.5 font-semibold text-[#183748] transition hover:bg-white">
                  Find your stay <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#sejour" className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
                  Imagine your séjour
                </a>
              </div>
              <p className="mt-8 max-w-lg text-sm leading-6 text-white/75">
                A guesthouse project in the making — explore the idea, browse sample rooms, and help us dream up your Riviera stay.
              </p>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 hidden w-1/3 rounded-tl-[100px] border-l border-t border-white/30 bg-white/10 p-7 text-sm text-white/90 backdrop-blur-md lg:block">
            <p className="font-serif text-xl italic">“La vie est belle”</p>
            <p className="mt-1 text-white/70">The Riviera is even lovelier when you stay awhile.</p>
          </div>
        </section>

        <section id="sejour" className="px-5 py-20 sm:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
            <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#eee5d9]">
              <img
                src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=85"
                alt="A sunlit street in a historic European neighbourhood"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 rounded-2xl border border-white/50 bg-white/90 px-5 py-4 shadow-lg backdrop-blur">
                <p className="font-serif text-lg text-[#183748]">Un séjour à votre rythme</p>
                <p className="mt-1 text-xs text-slate-600">A little rest, a little discovery</p>
              </div>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Gem className="h-4 w-4" /> The Perledenice feeling</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#183748] sm:text-4xl">More than a place to sleep. A little way to live Nice.</h2>
              <p className="mt-5 leading-7 text-slate-600">Picture an easy arrival, a welcoming room, and unhurried days between the old town and the sea. Perledenice is a demo concept for a future guesthouse, shaped around the small details that make a stay feel personal.</p>
              <p className="mt-4 leading-7 text-slate-600">Take the morning slowly, ask about local favourites, and leave room for a spontaneous walk along the Baie des Anges. The experiences below are ideas for the project, not confirmed or bookable services yet.</p>
              <Link href="/rooms" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#75533b] hover:underline">Explore the sample rooms <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f1e9] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Sparkles className="h-4 w-4" /> Little pleasures, big memories</p>
              <h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">The extras that make a séjour yours.</h2>
              <p className="mt-3 text-slate-600">A few ideas we’d love to bring to life. These are concept services for the demo; ask the host to confirm what will actually be available before making plans.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {littlePleasures.map(({ icon: Icon, title, text, note }) => (
                <article key={title} className="flex flex-col rounded-2xl border border-[#eee5d9] bg-[#fffdf9] p-6 shadow-sm">
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#f2d9bd]/50 text-[#75533b]"><Icon className="h-5 w-5" /></span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a97950]">{note}</p>
                  <h3 className="mt-2 font-serif text-xl text-[#183748]">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 sm:grid-cols-3 sm:px-8">
          {[
            { icon: MapPin, title: 'A lovely location', text: 'Use Nice as your starting point for the sea, the old town, and the Riviera.' },
            { icon: BedDouble, title: 'Room to unwind', text: 'Thoughtful stays for a romantic weekend, a family trip, or a longer escape.' },
            { icon: Wifi, title: 'Easy comforts', text: 'Settle in with handy amenities, a friendly welcome, and room to relax.' },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-[#eee5d9] bg-white p-6 shadow-sm shadow-[#d6c6b3]/10">
              <Icon className="mb-4 h-6 w-6 text-[#a97950]" />
              <h2 className="font-serif text-xl text-[#183748]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </section>

        <section id="riviera" className="bg-[#f7f1e9] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Sparkles className="h-4 w-4" /> A little inspiration</p>
                <h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">The Riviera, at your pace.</h2>
                <p className="mt-2 max-w-xl text-slate-600">Sea blues, sun-warmed streets, and those small moments you’ll remember long after you leave.</p>
              </div>
              <a href="https://www.explorenicecotedazur.com/en/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#75533b] hover:underline">Explore Nice <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {rivieraMoments.map((moment, index) => (
                <article key={moment.title} className={`group overflow-hidden rounded-2xl bg-white shadow-sm ${index === 1 ? 'md:translate-y-6' : ''}`}>
                  <div className="h-64 overflow-hidden"><img src={moment.image} alt={moment.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                  <div className="p-5"><h3 className="font-serif text-xl text-[#183748]">{moment.title}</h3><p className="mt-1 text-sm text-slate-600">{moment.caption}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]">Stay awhile</p>
                <h2 className="mt-2 font-serif text-3xl text-[#183748] sm:text-4xl">Find your room</h2>
                <p className="mt-2 text-slate-600">A comfortable little base for all your Nice adventures.</p>
              </div>
              <Link href="/rooms" className="hidden items-center gap-2 text-sm font-semibold text-[#75533b] hover:underline sm:inline-flex">All rooms <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{rooms.map((room) => <RoomCard key={room.id} room={room} />)}</div>
            <Link href="/rooms" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#75533b] hover:underline sm:hidden">Explore all rooms <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#183748] p-8 text-white sm:flex-row sm:items-center sm:p-12">
            <div>
              <p className="flex items-center gap-2 text-sm text-[#f2d9bd]"><Gem className="h-4 w-4" /> Your Riviera story starts here</p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">A little more sunshine?</h2>
              <p className="mt-2 max-w-xl text-white/75">Choose a sample room and imagine your dates for a future stay.</p>
            </div>
            <Link href="/rooms" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f2d9bd] px-6 py-3 font-semibold text-[#183748] transition hover:bg-white">See our rooms <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        <section className="border-y border-[#eee5d9] bg-[#f7f1e9] px-5 py-16 sm:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Coffee className="h-4 w-4" /> Take the pearl with you</p>
              <h2 className="mt-3 font-serif text-3xl text-[#183748]">Perledenice, in your pocket.</h2>
              <p className="mt-3 leading-7 text-slate-600">Scan this code with your phone camera to open the website and browse the rooms on mobile. Or share the link with someone dreaming of Nice.</p>
              <p className="mt-3 text-xs leading-5 text-slate-500">Demo website only — room rates, availability, and services are examples and are not confirmed for real-world booking.</p>
            </div>
            <div className="w-full max-w-[280px] justify-self-center md:justify-self-end">
              <QRCode data="https://perledenice-bnb.vercel.app" size={220} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#eee5d9] bg-white px-5 py-8 text-center text-sm text-slate-500">
        <p className="flex items-center justify-center gap-2 font-serif text-lg text-[#183748]"><Gem className="h-4 w-4 text-[#a97950]" /> Perledenice</p>
        <p className="mt-2">A little pearl in Nice, France</p>
        <p className="mt-2 text-xs">Demo concept · Services, prices, and availability are illustrative only.</p>
      </footer>
    </div>
  )
}
