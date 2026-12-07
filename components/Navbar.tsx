'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Home, Calendar, User, DollarSign } from 'lucide-react'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-8 lg:px-12">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-brand-600"
        >
          <DollarSign className="w-5 h-5 text-warm-500" />
          <span>Perledenice</span>
        </Link>

        <div className="flex items-center gap-2 md:gap-6">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              pathname === '/' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            Home
          </Link>
          <Link
            href="/rooms"
            className={`text-sm font-medium transition-colors ${
              pathname === '/rooms' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            Rooms
          </Link>
          <Link
            href="/admin"
            className={`text-sm font-medium transition-colors ${
              pathname === '/admin' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  )
}
