'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  FileText,
  HeartPulse,
  ArrowRight,
  Calendar,
} from 'lucide-react'
import DashboardNav from '@/components/layout/DashboardNav'
import DashboardAppointments from '@/components/dashboard/DashboardAppointments'
import DashboardPreVisit from '@/components/dashboard/DashboardPreVisit'
import DashboardOrders from '@/components/dashboard/DashboardOrders'
import DashboardVisitChecklist from '@/components/dashboard/DashboardVisitChecklist'
import DashboardBloodAlert from '@/components/dashboard/DashboardBloodAlert'
import DashboardQueue from '@/components/dashboard/DashboardQueue'
import DashboardFamily from '@/components/dashboard/DashboardFamily'
import { DASHBOARD_NAV } from '@/data/patient'

type PatientMe = {
  name: string
  mrId: string
  bloodType: string | null
}

export default function DashboardPage() {
  const router = useRouter()
  const [patient, setPatient] = useState<PatientMe | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('/api/auth/me')
        if (res.status === 401) {
          router.push('/login')
          return
        }
        if (res.ok) {
          const data = await res.json()
          if (!cancelled) setPatient(data.patient)
        }
      } catch {
        if (!cancelled) router.push('/login')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [router])

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  if (loading || !patient) {
    return (
      <div className="bg-slate-50 min-h-[50vh] flex items-center justify-center">
        <p className="text-sm text-slate-400">Memuat portal pasien...</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-50">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10">
          <div className="flex items-start justify-between gap-4 mb-2">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-900/60">
              Portal Pasien
            </p>
            <button
              type="button"
              onClick={logout}
              className="text-xs font-semibold text-slate-500 hover:text-rose-600"
            >
              Keluar
            </button>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
            Halo, {patient.name.split(' ')[0]}
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            No. Rekam Medis <span className="font-semibold text-slate-700">{patient.mrId}</span>
            {patient.bloodType ? (
              <>
                {' · '}Golongan Darah{' '}
                <span className="font-semibold text-slate-700">{patient.bloodType}</span>
              </>
            ) : null}
          </p>
          <DashboardNav />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {DASHBOARD_NAV.filter((item) => item.href !== '/dashboard').map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:-translate-y-1 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-4">
                {item.href.includes('wellness') ? <HeartPulse size={20} /> : <FileText size={20} />}
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-900">
                {item.label}
              </h2>
              <p className="text-sm text-slate-500 mb-4">{item.description}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600">
                Buka <ArrowRight size={12} />
              </span>
            </Link>
          ))}

          <Link
            href="/appointments/new"
            className="bg-blue-900 text-white rounded-2xl p-6 shadow-sm hover:bg-blue-950 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
              <Calendar size={20} />
            </div>
            <h2 className="text-lg font-bold mb-1">Buat Janji Baru</h2>
            <p className="text-sm text-blue-200 mb-4">
              Pilih dokter, cabang, dan jadwal konsultasi Anda.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-300">
              Mulai booking <ArrowRight size={12} />
            </span>
          </Link>
        </div>

        <DashboardVisitChecklist />
        <DashboardBloodAlert />
        <DashboardQueue />
        <DashboardFamily />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          <DashboardAppointments />
          <DashboardPreVisit />
        </div>

        <div className="mb-5">
          <DashboardOrders />
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <h3 className="font-bold text-slate-900 mb-4">Akses Cepat</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { href: '/find-doctor', label: 'Cari Dokter' },
              { href: '/visit-prep', label: 'Persiapan Kunjungan' },
              { href: '/blood-bank', label: 'Bank Darah' },
              { href: '/hospitals', label: 'Cabang RS' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
