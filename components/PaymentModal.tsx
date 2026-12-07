'use client'

import React from 'react'
import { X, CreditCard, CheckCircle2, Loader2 } from 'lucide-react'

type PaymentModalProps = {
  open: boolean
  onClose: () => void
  onSuccess: () => void
  amount: number
}

export default function PaymentModal({
  open,
  onClose,
  onSuccess,
  amount,
}: PaymentModalProps) {
  const [processing, setProcessing] = React.useState(false)
  const [success, setSuccess] = React.useState(false)

  if (!open) return null

  const handlePay = async () => {
    setProcessing(true)
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 1500))
    setProcessing(false)
    setSuccess(true)
    setTimeout(() => {
      onSuccess()
      onClose()
    }, 800)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white rounded-xl shadow-xl border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold">Demo Payment</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {!success ? (
            <>
              <div className="mb-6 text-sm text-slate-600">
                Total to pay: <span className="font-semibold text-brand-600">${amount}</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50">
                  <CreditCard className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-600">Card number</span>
                  <input
                    type="text"
                    placeholder="4242 4242 4242 4242"
                    className="flex-1 bg-transparent text-sm text-slate-900 outline-none"
                    defaultValue="4242 4242 4242 4242"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-xs text-slate-400">Expiry</span>
                    <input type="text" placeholder="12/30" className="bg-transparent text-sm text-slate-900 outline-none" />
                  </div>
                  <div className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-xs text-slate-400">CVC</span>
                    <input type="text" placeholder="123" className="bg-transparent text-sm text-slate-900 outline-none" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">
                This is a demo. Use card <span className="font-mono text-slate-300">4242...</span> to succeed.
              </p>
              <button
                onClick={handlePay}
                disabled={processing}
                className="w-full btn-primary py-3"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...
                  </>
                ) : (
                  'Pay now'
                )}
              </button>
            </>
          ) : (
            <div className="text-center py-8">
              <CheckCircle2 className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900">Payment successful!</h3>
              <p className="text-sm text-slate-600">Your booking is confirmed.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
