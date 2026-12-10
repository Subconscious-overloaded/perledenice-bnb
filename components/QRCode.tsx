'use client'

import { useEffect, useState } from 'react'
import { Smartphone, Link } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

const DEFAULT_QR_DATA = 'https://perledenice-bnb.vercel.app'

type QRCodeProps = {
  data?: string
  size?: number
}

export default function QRCode({ data = DEFAULT_QR_DATA, size = 200 }: QRCodeProps) {
  const [qrUrl, setQrUrl] = useState<string>('')
  const { t } = useI18n()

  useEffect(() => {
    // Generate QR code via goqr.me API (no install needed)
    const encoded = encodeURIComponent(data)
    setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}`)
  }, [data, size])

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Smartphone className="w-4 h-4 text-brand-600" />
        {t('qr.scanToOpen')}
      </div>
      <div className="relative group">
        <img
          src={qrUrl}
          alt="QR Code"
          className="w-auto h-auto rounded-lg border border-slate-200 bg-white p-2 shadow-md"
          loading="lazy"
        />
        <button
          onClick={() => {
            window.open(qrUrl, '_blank')
          }}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm rounded-lg"
        >
          <span className="text-white text-sm font-medium">{t('qr.openFull')}</span>
        </button>
      </div>
      <p className="text-xs text-slate-500 text-center max-w-xs">
        {t('qr.caption')}
      </p>
    </div>
  )
}

export function ShareQR({ data }: { data: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <QRCode data={data} size={160} />
      <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
        <Link className="w-3 h-3 text-slate-400" />
        <span className="truncate max-w-xs">{data}</span>
      </div>
    </div>
  )
}
