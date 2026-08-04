import Link from 'next/link'
import { Briefcase, HeartPulse, Laptop, Stethoscope } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'

const OPENINGS = [
  {
    title: 'Perawat IGD',
    type: 'Full-time',
    location: 'Jakarta Selatan',
    icon: <HeartPulse size={18} />,
  },
  {
    title: 'Dokter Umum Jaga',
    type: 'Full-time',
    location: 'Tangerang',
    icon: <Stethoscope size={18} />,
  },
  {
    title: 'Frontend Engineer (Healthcare)',
    type: 'Full-time',
    location: 'Remote / Hybrid',
    icon: <Laptop size={18} />,
  },
  {
    title: 'Patient Experience Officer',
    type: 'Full-time',
    location: 'Bandung',
    icon: <Briefcase size={18} />,
  },
]

export default function CareersPage() {
  return (
    <InfoPageShell
      eyebrow="Karir"
      title="Bergabung dengan ThafhanHospital"
      description="Bangun karier di layanan kesehatan yang menggabungkan keunggulan klinis dan produk digital untuk pasien."
      ctaHref="/contact"
      ctaLabel="Kirim Lamaran"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {OPENINGS.map((job) => (
          <div
            key={job.title}
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-4">
              {job.icon}
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-1">{job.title}</h2>
            <p className="text-sm text-slate-500 mb-4">
              {job.type} · {job.location}
            </p>
            <Link href="/contact" className="text-sm font-semibold text-teal-600">
              Lamar posisi ini →
            </Link>
          </div>
        ))}
      </div>
    </InfoPageShell>
  )
}
