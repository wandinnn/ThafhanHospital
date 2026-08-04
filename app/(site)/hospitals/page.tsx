import Link from 'next/link'
import { MapPin, Phone, ArrowRight, Clock } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { HOSPITAL_BRANCHES, BRAND } from '@/lib/constants'

const BRANCH_META: Record<
  (typeof HOSPITAL_BRANCHES)[number],
  { city: string; address: string; hours: string }
> = {
  'ThafhanHospital Jakarta': {
    city: 'Jakarta',
    address: 'Kawasan kesehatan pusat Jakarta',
    hours: 'IGD 24 jam · Poliklinik 08.00–17.00',
  },
  'ThafhanHospital Cikarang': {
    city: 'Cikarang',
    address: 'Koridor industri & residensial Cikarang',
    hours: 'IGD 24 jam · Poliklinik 08.00–17.00',
  },
  'ThafhanHospital Bandung': {
    city: 'Bandung',
    address: 'Kota Bandung — cabang praktik Dokter Umum tersedia',
    hours: 'IGD 24 jam · Poliklinik 08.00–17.00',
  },
}

export default function HospitalsPage() {
  return (
    <InfoPageShell
      eyebrow="Jaringan Kami"
      title="Rumah Sakit & Cabang"
      description="ThafhanHospital melayani 3 kota: Jakarta, Cikarang, dan Bandung. Pilih cabang terdekat untuk konsultasi atau buat janji."
      ctaHref="/find-doctor"
      ctaLabel="Cari Dokter di Cabang"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {HOSPITAL_BRANCHES.map((branch, index) => {
          const meta = BRANCH_META[branch]
          return (
            <div
              key={branch}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                  {meta.city}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-1">{branch}</h2>
              <p className="text-sm text-slate-500 mb-3">{meta.address}</p>
              <p className="text-xs text-slate-500 mb-2 flex items-center gap-2">
                <Phone size={12} /> Hotline {BRAND.hotline}
              </p>
              <p className="text-xs text-slate-500 mb-5 flex items-center gap-2">
                <Clock size={12} /> {meta.hours}
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                <Link
                  href={`/appointments/new?location=${encodeURIComponent(branch)}`}
                  className="text-xs font-semibold text-teal-600 inline-flex items-center gap-1"
                >
                  Buat janji di sini <ArrowRight size={12} />
                </Link>
                <Link
                  href="/find-doctor"
                  className="text-xs font-semibold text-blue-900 inline-flex items-center gap-1"
                >
                  Lihat dokter <ArrowRight size={12} />
                </Link>
              </div>
              <p className="sr-only">Cabang #{index + 1}</p>
            </div>
          )
        })}
      </div>
    </InfoPageShell>
  )
}
