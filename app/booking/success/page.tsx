import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { CheckCircle2 } from 'lucide-react'

export default function BookingSuccess() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold">Booking confirmed!</h1>
          <p className="text-slate-600 mb-8">
            Thank you for booking with Perledenice. Your reservation is confirmed.
          </p>
          <Link
            href="/"
            className="btn-primary px-8 py-3"
          >
            Back to home
          </Link>
        </div>
      </section>
    </div>
  )
}
