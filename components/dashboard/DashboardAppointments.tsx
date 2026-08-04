'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Bell, Calendar, Clock, MapPin, User } from 'lucide-react'
import { readStoredAppointments, type StoredAppointment } from '@/lib/booking'

type ApiAppointment = StoredAppointment & {
  id?: string
  status?: string
}

export default function DashboardAppointments() {
  const router = useRouter()
  const [appointments, setAppointments] = useState<ApiAppointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch('/api/appointments')
        if (res.status === 401) {
          router.push('/login')
          return
        }
        if (res.ok) {
          const data = await res.json()
          if (!cancelled) {
            setAppointments(data.appointments ?? [])
            setLoading(false)
          }
          return
        }
      } catch {
        // fallback localStorage
      }

      if (!cancelled) {
        setAppointments(readStoredAppointments())
        setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [router])

  if (loading) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6">
        <p className="text-sm text-slate-400">Memuat janji temu...</p>
      </div>
    )
  }

  if (appointments.length === 0) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={18} className="text-blue-900" />
          <h3 className="font-bold text-slate-900">Janji Temu Anda</h3>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          Belum ada janji tersimpan. Buat janji dari Cari Dokter untuk melihatnya di sini.
        </p>
        <Link
          href="/appointments/new"
          className="inline-flex text-xs font-bold text-teal-600 hover:text-teal-700"
        >
          Buat janji sekarang →
        </Link>
      </div>
    )
  }

  const latest = appointments[0]
  const activeCount = appointments.filter((a) => a.status !== 'CANCELLED').length

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-blue-900" />
          <h3 className="font-bold text-slate-900">Janji Temu Anda</h3>
        </div>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
          {activeCount || appointments.length} tersimpan
        </span>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 mb-4 flex items-start gap-2">
        <Bell size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-900 leading-relaxed">
          <strong>Pengingat:</strong> Siapkan KTP/asuransi dan datang 15 menit sebelum{' '}
          <strong>{latest.date}</strong> pukul <strong>{latest.timeSlot.split(' - ')[0]}</strong>.
          Untuk konfirmasi, gunakan tombol WhatsApp di halaman booking.
        </p>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 mb-4">
        <p className="text-[10px] font-black uppercase tracking-widest text-blue-900/50 mb-1">
          Kode Booking
        </p>
        <p className="text-lg font-black text-blue-900 tracking-wide mb-3">{latest.code}</p>
        <ul className="space-y-2 text-sm text-slate-700">
          <li className="flex items-start gap-2">
            <User size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.doctor}</span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.location}</span>
          </li>
          <li className="flex items-start gap-2">
            <Calendar size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.date}</span>
          </li>
          <li className="flex items-start gap-2">
            <Clock size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.timeSlot}</span>
          </li>
        </ul>
      </div>

      {appointments.length > 1 && (
        <div className="space-y-2 mb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Sebelumnya</p>
          {appointments.slice(1, 4).map((item) => (
            <div
              key={`${item.code}-${item.createdAt}`}
              className="flex items-center justify-between text-xs text-slate-600 border-b border-slate-100 pb-2"
            >
              <span className="font-semibold text-slate-800">{item.code}</span>
              <span>
                {item.date} · {item.timeSlot}
              </span>
            </div>
          ))}
        </div>
      )}

      <Link
        href="/appointments/new"
        className="inline-flex text-xs font-bold text-teal-600 hover:text-teal-700"
      >
        Buat janji baru →
      </Link>
    </div>
  )
}
