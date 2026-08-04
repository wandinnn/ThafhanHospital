import Link from 'next/link'
import {
  Activity,
  Calendar,
  Droplet,
  FileText,
  HeartPulse,
  ArrowRight,
} from 'lucide-react'
import DashboardNav from '@/components/layout/DashboardNav'
import { MOCK_PATIENT, DASHBOARD_NAV } from '@/data/patient'

export default function DashboardPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-900/60 mb-2">
            Portal Pasien
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
            Halo, {MOCK_PATIENT.name.split(' ')[0]}
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            No. Rekam Medis <span className="font-semibold text-slate-700">{MOCK_PATIENT.mrId}</span>
            {' · '}Golongan Darah{' '}
            <span className="font-semibold text-slate-700">{MOCK_PATIENT.bloodType}</span>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-100 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={18} className="text-blue-900" />
              <h3 className="font-bold text-slate-900">Ringkasan Cepat</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex justify-between border-b border-slate-100 pb-3">
                <span>Janji aktif</span>
                <span className="font-semibold text-slate-900">1 terjadwal</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-3">
                <span>Hasil lab terbaru</span>
                <span className="font-semibold text-slate-900">14 Mei 2026</span>
              </li>
              <li className="flex justify-between">
                <span>Skor wellness</span>
                <span className="font-semibold text-emerald-600">Lihat tren</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Droplet size={18} className="text-rose-600" />
              <h3 className="font-bold text-slate-900">Akses Cepat</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { href: '/find-doctor', label: 'Cari Dokter' },
                { href: '/services', label: 'Paket MCU' },
                { href: '/blood-bank', label: 'Bank Darah' },
                { href: '/symptom-checker', label: 'Cek Gejala' },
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
        </div>
      </section>
    </div>
  )
}
