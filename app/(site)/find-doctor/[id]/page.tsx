import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Star,
  Activity,
  Clock,
} from 'lucide-react'
import { getDoctorById } from '@/data/doctors'
import { buildAppointmentHref, doctorDisplayName } from '@/lib/booking'

interface PageProps {
  params: { id: string }
}

export default function DoctorDetailPage({ params }: PageProps) {
  const doctor = getDoctorById(params.id)
  if (!doctor) notFound()

  return (
    <div className="bg-slate-50 min-h-screen">
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #0c4a6e 55%, #134e4a 100%)' }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 lg:px-8 py-10 md:py-14">
          <Link
            href="/find-doctor"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            Kembali ke Cari Dokter
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div
              className={`w-28 h-28 md:w-36 md:h-36 rounded-3xl bg-gradient-to-br ${doctor.avatarColor} overflow-hidden shadow-xl relative flex-shrink-0`}
            >
              {doctor.photo ? (
                <Image
                  src={doctor.photo}
                  alt={doctor.name}
                  width={144}
                  height={144}
                  className="object-cover w-full h-full"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-3xl font-black">
                  {doctor.initials}
                </div>
              )}
              <div
                className={`absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 border-white ${
                  doctor.available ? 'bg-emerald-400' : 'bg-slate-300'
                }`}
              />
            </div>

            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-teal-300 mb-2">
                Profil Dokter
              </p>
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-1">
                {doctor.name}
              </h1>
              <p className="text-teal-100 font-semibold mb-4">{doctor.credentials}</p>

              <div className="flex flex-wrap items-center gap-3 text-sm text-white/85 mb-6">
                <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1">
                  <Activity size={13} />
                  {doctor.specialty}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1">
                  <MapPin size={13} />
                  {doctor.hospital}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1">
                  <Star size={13} className="text-amber-300 fill-amber-300" />
                  {doctor.rating} ({doctor.reviewCount})
                </span>
              </div>

              <Link
                href={buildAppointmentHref(doctor)}
                className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-bold px-6 py-3 rounded-full text-sm transition-colors"
              >
                <Calendar size={15} />
                Buat Janji dengan {doctor.name.split(',')[0]}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 lg:px-8 py-10 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
              Pengalaman
            </p>
            <p className="text-2xl font-black text-blue-900">{doctor.experience}</p>
            <p className="text-sm text-slate-500 mt-2">Praktik klinis sebagai {doctor.specialty}</p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={16} className="text-blue-900" />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Jadwal Praktik
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {doctor.schedule.map((day) => (
                <span
                  key={day}
                  className="text-sm font-semibold bg-blue-50 text-blue-800 px-3 py-1.5 rounded-xl"
                >
                  {day}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              {doctor.available
                ? `${doctorDisplayName(doctor)} tersedia untuk konsultasi pada hari praktik di atas. Slot jam dipilih saat membuat janji.`
                : 'Dokter sedang tidak menerima janji baru untuk sementara.'}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-2">Tentang dokter</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {doctor.name} adalah {doctor.specialty.toLowerCase()} di {doctor.hospital} dengan
            pengalaman {doctor.experience.toLowerCase()}. Melayani konsultasi rawat jalan untuk
            keluhan umum dan rujukan spesialis bila diperlukan.
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-2">Estimasi biaya konsultasi</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Perkiraan biaya konsultasi {doctor.specialty.toLowerCase()} di {doctor.hospital} (belum
            termasuk tindakan / lab). Angka bersifat ilustratif untuk FE.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { label: 'Konsultasi awal', value: 'Rp150.000 – Rp250.000' },
              { label: 'Kontrol ulang', value: 'Rp100.000 – Rp200.000' },
              { label: 'Telekonsultasi*', value: 'Rp120.000 – Rp220.000' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-black text-blue-900">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mb-5">
            *Telekonsultasi production menyusul. Estimasi final dikonfirmasi admisi cabang.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={buildAppointmentHref(doctor)}
              className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
            >
              BOOK NOW
            </Link>
            <Link
              href="/find-doctor"
              className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-full hover:border-blue-300 transition-colors"
            >
              Lihat dokter lain
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
