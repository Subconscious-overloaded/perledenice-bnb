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
import { useI18n } from '@/lib/i18n'

export default function Home() {
  const [rooms, setRooms] = useState<ReturnType<typeof getRooms>>([])
  const { t } = useI18n()

  useEffect(() => {
    initRooms()
    setRooms(getRooms())
  }, [])

  const experiences = [
    { title: t('home.e1t'), caption: t('home.e1c'), image: VILLA_IMAGES.pool, alt: t('home.e1a') },
    { title: t('home.e2t'), caption: t('home.e2c'), image: VILLA_IMAGES.poolEvening, alt: t('home.e2a') },
    { title: t('home.e3t'), caption: t('home.e3c'), image: VILLA_IMAGES.gardenBreakfast, alt: t('home.e3a') },
    { title: t('home.e4t'), caption: t('home.e4c'), image: VILLA_IMAGES.teaParty, alt: t('home.e4a') },
    { title: t('home.e5t'), caption: t('home.e5c'), image: VILLA_IMAGES.romanticDinner, alt: t('home.e5a') },
    { title: t('home.e6t'), caption: t('home.e6c'), image: VILLA_IMAGES.spa, alt: t('home.e6a') },
  ]

  const littlePleasures = [
    { icon: Coffee, title: t('home.p1t'), text: t('home.p1x'), note: t('home.p1n') },
    { icon: Utensils, title: t('home.p2t'), text: t('home.p2x'), note: t('home.p2n') },
    { icon: CarFront, title: t('home.p3t'), text: t('home.p3x'), note: t('home.p3n') },
    { icon: ShoppingBag, title: t('home.p4t'), text: t('home.p4x'), note: t('home.p4n') },
  ]

  return (
    <div className="min-h-screen bg-[#fffdf9] text-slate-800">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-[#102c3c] text-white">
          <div className="absolute inset-0 -z-20"><img src={VILLA_IMAGES.exterior} alt="" className="h-full w-full object-cover object-center" fetchPriority="high" /></div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102c3c]/90 via-[#102c3c]/55 to-[#102c3c]/15" />
          <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-20 sm:px-8 lg:min-h-[700px]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"><MapPin className="h-4 w-4 text-amber-200" /> {t('home.location')}</span>
              <p className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-100"><Gem className="h-4 w-4" /> {t('brand.tagline')}</p>
              <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.08] sm:text-6xl lg:text-7xl">{t('home.heroPre')} <span className="italic text-amber-100">{t('home.heroAccent')}</span> {t('home.heroPost')}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">{t('home.heroSub')}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/rooms" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f2d9bd] px-7 py-3.5 font-semibold text-[#183748] transition hover:bg-white">{t('home.ctaStay')} <ArrowRight className="flip-rtl h-4 w-4" /></Link><a href="#sejour" className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">{t('home.ctaImagine')}</a></div>
              <p className="mt-8 max-w-lg text-sm leading-6 text-white/80">{t('home.heroNote')}</p>
            </div>
          </div>
        </section>

        <section id="sejour" className="px-5 py-20 sm:px-8"><div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2"><div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#eee5d9]"><img src={VILLA_IMAGES.pool} alt={t('home.e1a')} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute bottom-4 left-4 rounded-2xl border border-white/50 bg-white/90 px-5 py-4 shadow-lg backdrop-blur"><p className="font-serif text-lg text-[#183748]">{t('home.overlayTitle')}</p><p className="mt-1 text-xs text-slate-600">{t('home.overlaySub')}</p></div></div><div><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Gem className="h-4 w-4" /> {t('home.feelKicker')}</p><h2 className="mt-4 font-serif text-3xl leading-tight text-[#183748] sm:text-4xl">{t('home.feelTitle')}</h2><p className="mt-5 leading-7 text-slate-600">{t('home.feelText')}</p><Link href="/rooms" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#75533b] hover:underline">{t('home.feelCta')} <ArrowRight className="flip-rtl h-4 w-4" /></Link></div></div></section>

        <section className="bg-[#f7f1e9] px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto max-w-6xl"><div className="mb-8 max-w-2xl"><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Sparkles className="h-4 w-4" /> {t('home.extrasKicker')}</p><h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">{t('home.extrasTitle')}</h2><p className="mt-3 text-slate-600">{t('home.extrasSub')}</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{littlePleasures.map(({ icon: Icon, title, text, note }) => <article key={title} className="flex flex-col rounded-2xl border border-[#eee5d9] bg-[#fffdf9] p-6 shadow-sm"><span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#f2d9bd]/50 text-[#75533b]"><Icon className="h-5 w-5" /></span><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a97950]">{note}</p><h3 className="mt-2 font-serif text-xl text-[#183748]">{title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{text}</p></article>)}</div><Link href="#plan-your-moment" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#183748] px-6 py-3 text-sm font-semibold text-white">{t('home.extrasCta')} <ArrowRight className="flip-rtl h-4 w-4" /></Link></div></section>

        <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 sm:grid-cols-3 sm:px-8">{[{ icon: MapPin, title: t('home.f1t'), text: t('home.f1x') }, { icon: BedDouble, title: t('home.f2t'), text: t('home.f2x') }, { icon: Wifi, title: t('home.f3t'), text: t('home.f3x') }].map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-[#eee5d9] bg-white p-6 shadow-sm"><Icon className="mb-4 h-6 w-6 text-[#a97950]" /><h2 className="font-serif text-xl text-[#183748]">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</section>

        <section className="bg-[#f7f1e9] px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto max-w-6xl"><div className="mb-8"><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Sparkles className="h-4 w-4" /> {t('home.galKicker')}</p><h2 className="mt-3 font-serif text-3xl text-[#183748] sm:text-4xl">{t('home.galTitle')}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('home.galSub')}</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{experiences.map((item) => <article key={item.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm"><div className="h-64 overflow-hidden"><img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div><div className="p-5"><h3 className="font-serif text-xl text-[#183748]">{item.title}</h3><p className="mt-1 text-sm text-slate-600">{item.caption}</p></div></article>)}</div></div></section>

        <section className="px-5 py-20 sm:px-8"><div className="mx-auto max-w-6xl"><div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]">{t('home.roomsKicker')}</p><h2 className="mt-2 font-serif text-3xl text-[#183748] sm:text-4xl">{t('home.roomsTitle')}</h2><p className="mt-2 text-slate-600">{t('home.roomsSub')}</p></div><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{rooms.map((room) => <RoomCard key={room.id} room={room} />)}</div></div></section>

        <section className="px-5 pb-16 sm:px-8"><div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#183748] p-8 text-white sm:flex-row sm:items-center sm:p-12"><div><p className="flex items-center gap-2 text-sm text-[#f2d9bd]"><Gem className="h-4 w-4" /> {t('home.ctaKicker')}</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">{t('home.ctaTitle')}</h2><p className="mt-2 max-w-xl text-white/75">{t('home.ctaText')}</p></div><Link href="/rooms" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f2d9bd] px-6 py-3 font-semibold text-[#183748] transition hover:bg-white">{t('home.ctaButton')} <ArrowRight className="flip-rtl h-4 w-4" /></Link></div></section>

        <ExperienceRequestForm />

        <section className="border-y border-[#eee5d9] bg-[#f7f1e9] px-5 py-16 sm:px-8"><div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto]"><div className="max-w-xl"><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#a97950]"><Coffee className="h-4 w-4" /> {t('home.qrKicker')}</p><h2 className="mt-3 font-serif text-3xl text-[#183748]">{t('home.qrTitle')}</h2><p className="mt-3 leading-7 text-slate-600">{t('home.qrText')}</p><p className="mt-3 text-xs leading-5 text-slate-500">{t('home.qrNote')}</p></div><div className="w-full max-w-[280px] justify-self-center md:justify-self-end"><QRCode data="https://perledenice-bnb.vercel.app" size={220} /></div></div></section>
      </main>
      <footer className="border-t border-[#eee5d9] bg-white px-5 py-8 text-center text-sm text-slate-500"><p className="flex items-center justify-center gap-2 font-serif text-lg text-[#183748]"><Gem className="h-4 w-4 text-[#a97950]" /> Perledenice</p><p className="mt-2">{t('footer.tag')}</p><p className="mt-2 text-xs">{t('footer.note')}</p></footer>
    </div>
  )
}