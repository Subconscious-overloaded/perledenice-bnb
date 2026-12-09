'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Gem } from 'lucide-react'

export default function Navbar() {
  const pathname = usePathname()

  const linkClass = (active: boolean) =>
    `rounded-full px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${active ? 'bg-[#f7f1e9] text-[#75533b]' : 'text-slate-600 hover:bg-[#f7f1e9] hover:text-[#183748]'}`

  return (
    <nav className="sticky top-0 z-50 border-b border-[#eee5d9] bg-[#fffdf9]/95 backdrop-blur supports-[backdrop-filter]:bg-[#fffdf9]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-[#183748]" aria-label="Perledenice home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e7d2bb] bg-white shadow-sm">
            <Gem className="h-5 w-5 text-[#a97950]" />
          </span>
          <span>
            <span className="block font-serif text-xl font-semibold leading-tight">Perledenice</span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#a97950] sm:block">A pearl on the Riviera</span>
          </span>
        </Link>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} className={linkClass(pathname === '/')}>Home</Link>
          <Link href="/rooms" aria-current={pathname.startsWith('/rooms') ? 'page' : undefined} className={linkClass(pathname.startsWith('/rooms'))}>Stay</Link>
          <Link href="/experiences" aria-current={pathname.startsWith('/experiences') ? 'page' : undefined} className={linkClass(pathname.startsWith('/experiences'))}>Experiences</Link>
          <Link href="/admin" aria-current={pathname.startsWith('/admin') ? 'page' : undefined} className={linkClass(pathname.startsWith('/admin'))}>Admin</Link>
        </div>
      </div>
    </nav>
  )
}
