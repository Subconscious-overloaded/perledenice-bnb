'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import QRCode from '@/components/QRCode'
import { CheckCircle2, Mail, Phone } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

export default function BookingSuccess() {
  const siteUrl = 'https://perledenice-bnb.vercel.app'
  const { t } = useI18n()

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>

          <div>
            <h1 className="text-3xl font-bold">{t('success.title')}</h1>
            <p className="text-slate-600 mt-2">
              {t('success.sub')}
            </p>
          </div>

          {/* QR Code to access the site */}
          <QRCode data={siteUrl} size={220} />

          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-200">
            <div className="flex flex-col items-center">
              <Mail className="w-5 h-5 text-brand-600 mb-1" />
              <span className="text-xs text-slate-500">{t('success.contact')}</span>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="w-5 h-5 text-brand-600 mb-1" />
              <span className="text-xs text-slate-500">+33 4 93 00 00 00</span>
            </div>
          </div>

          <Link
            href="/"
            className="btn-primary px-8 py-3 w-full"
          >
            {t('success.back')}
          </Link>
        </div>
      </section>

      <footer className="py-10 border-t border-slate-200 bg-white px-4 text-center text-sm text-slate-500">
        {t('success.footer')}
      </footer>
    </div>
  )
}