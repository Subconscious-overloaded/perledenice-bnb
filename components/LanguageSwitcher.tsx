'use client'

import { useEffect, useRef, useState } from 'react'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { LANGS, LANG_NATIVE_NAMES, useI18n, type Lang } from '@/lib/i18n'

/** Compact globe dropdown in the navbar — shows native language names, like pro hospitality sites. */
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const choose = (next: Lang) => {
    setLang(next)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('lang.switchAria')}
        className="flex items-center gap-1 rounded-full border border-[#eee5d9] bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-[#f7f1e9] hover:text-[#183748] sm:px-3"
      >
        <Globe className="h-3.5 w-3.5 text-[#a97950]" />
        <span className="uppercase">{lang}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('lang.label')}
          className="absolute end-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl border border-[#eee5d9] bg-white py-1 shadow-lg"
        >
          {LANGS.map((code) => (
            <li key={code} role="option" aria-selected={code === lang}>
              <button
                type="button"
                onClick={() => choose(code)}
                className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-start text-sm transition-colors hover:bg-[#f7f1e9] ${code === lang ? 'font-semibold text-[#75533b]' : 'text-slate-700'}`}
              >
                <span>{LANG_NATIVE_NAMES[code]}</span>
                {code === lang && <Check className="h-3.5 w-3.5 text-[#a97950]" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}