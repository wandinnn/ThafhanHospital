import Link from 'next/link'
import { MapPin, Phone, ArrowRight } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { HOSPITAL_BRANCHES, BRAND } from '@/lib/constants'

export default function HospitalsPage() {
  return (
    <InfoPageShell
      eyebrow="Jaringan Kami"
      title="Rumah Sakit & Cabang"
      description="Temukan cabang ThafhanHospital terdekat untuk konsultasi, medical check up, dan layanan unggulan lainnya."
      ctaHref="/find-doctor"
      ctaLabel="Cari Dokter di Cabang"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {HOSPITAL_BRANCHES.map((branch, index) => (
          <div
            key={branch}
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                <MapPin size={18} />
              </div>
              <span className="text-xs font-bold text-slate-400">#{index + 1}</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">{branch}</h2>
            <p className="text-sm text-slate-500 mb-4 flex items-center gap-2">
              <Phone size={13} /> Hotline {BRAND.hotline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/find-doctor"
                className="text-xs font-semibold text-blue-900 inline-flex items-center gap-1"
              >
                Lihat dokter <ArrowRight size={12} />
              </Link>
              <Link
                href="/appointments/new"
                className="text-xs font-semibold text-teal-600 inline-flex items-center gap-1"
              >
                Buat janji <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </InfoPageShell>
  )
}
