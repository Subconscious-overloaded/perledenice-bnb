import Navbar from '@/components/Navbar'
import AdminBookings from '@/components/AdminBookings'

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <AdminBookings />
    </div>
  )
}
