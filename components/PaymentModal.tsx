'use client'

import React from 'react'
import { X, CreditCard, CheckCircle2, Loader2 } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

type PaymentModalProps = {
  open: boolean
  onClose: () => void
  onSuccess: () => void
  amount: number
}

export default function PaymentModal({ open, onClose, onSuccess, amount }: PaymentModalProps) {
  const [processing, setProcessing] = React.useState(false)
  const [success, setSuccess] = React.useState(false)
  const { t, money } = useI18n()

  if (!open) return null

  const handlePay = async () => {
    setProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 900))
    setProcessing(false)
    setSuccess(true)
    setTimeout(() => {
      onSuccess()
      onClose()
      setSuccess(false)
    }, 800)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div><h2 className="text-lg font-bold">{t('pay.title')}</h2><p className="text-xs text-slate-500">{t('pay.noPayment')}</p></div>
          <button type="button" onClick={onClose} aria-label={t('pay.closeAria')} className="text-slate-400 hover:text-slate-600"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6">
          {!success ? (
            <>
              <div className="mb-6 text-sm text-slate-600">{t('pay.demoTotal')} <span className="font-semibold text-brand-600">{money(amount)}</span></div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"><CreditCard className="h-4 w-4 text-slate-400" /><span className="text-sm text-slate-600">{t('pay.sampleCard')}</span><span className="flex-1 text-right font-mono text-sm text-slate-500">•••• 4242</span></div>
                <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-900">{t('pay.warning')}</p>
              </div>
              <button type="button" onClick={handlePay} disabled={processing} className="btn-primary mt-5 w-full py-3">{processing ? <><Loader2 className="me-2 h-4 w-4 animate-spin" /> {t('pay.simulating')}</> : t('pay.button')}</button>
            </>
          ) : (
            <div className="py-8 text-center"><CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-green-500" /><h3 className="text-lg font-bold text-slate-900">{t('pay.saved')}</h3><p className="text-sm text-slate-600">{t('pay.noPaymentMade')}</p></div>
          )}
        </div>
      </div>
    </div>
  )
}