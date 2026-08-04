import Link from 'next/link'
import {
  ClipboardList,
  CreditCard,
  FileText,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  Car,
  UserRound,
} from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { BRAND } from '@/lib/constants'

const PREP_STEPS = [
  {
    icon: <ClipboardList size={20} />,
    title: '1. Siapkan dokumen',
    items: ['KTP / identitas', 'Kartu asuransi (jika ada)', 'Kode booking janji', 'Hasil lab/rujukan lama (opsional)'],
  },
  {
    icon: <Clock size={20} />,
    title: '2. Datang lebih awal',
    items: ['Hadir 15 menit sebelum jadwal', 'Konfirmasi di admisi poliklinik', 'Ambil nomor antrean bila diminta'],
  },
  {
    icon: <UserRound size={20} />,
    title: '3. Alur di RS',
    items: ['Admisi → verifikasi data', 'Menunggu panggilan poliklinik', 'Konsultasi dokter', 'Farmasi / tindakan bila perlu'],
  },
  {
    icon: <Car size={20} />,
    title: '4. Parkir & akses',
    items: ['Ikuti petunjuk parkir cabang', 'Gunakan pintu utama / lobby pasien', 'Tanyakan information desk bila tersesat'],
  },
]

export default function VisitPrepPage() {
  return (
    <InfoPageShell
      eyebrow="Panduan Pasien"
      title="Persiapan Kunjungan"
      description="Checklist singkat agar kunjungan ke ThafhanHospital lebih lancar — dari dokumen, waktu datang, hingga alur admisi."
      ctaHref="/appointments/new"
      ctaLabel="Buat Janji Temu"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {PREP_STEPS.map((step) => (
          <div key={step.title} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-4">
              {step.icon}
            </div>
            <h2 className="font-bold text-slate-900 mb-3">{step.title}</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              {step.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-teal-500 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-10">
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <FileText className="text-blue-900 mb-3" size={20} />
          <h3 className="font-bold text-slate-900 mb-2">Isi pre-visit</h3>
          <p className="text-sm text-slate-500 mb-4 leading-relaxed">
            Isi 5 pertanyaan singkat sebelum datang agar dokter lebih siap saat konsultasi.
          </p>
          <Link
            href="/pre-visit"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600"
          >
            Isi formulir <ArrowRight size={13} />
          </Link>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <MapPin className="text-blue-900 mb-3" size={20} />
          <h3 className="font-bold text-slate-900 mb-2">Pilih cabang</h3>
          <p className="text-sm text-slate-500 mb-4 leading-relaxed">
            Jakarta, Cikarang, atau Bandung — pastikan janji sesuai lokasi praktik dokter.
          </p>
          <Link
            href="/hospitals"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600"
          >
            Lihat cabang <ArrowRight size={13} />
          </Link>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <ShieldCheck className="text-blue-900 mb-3" size={20} />
          <h3 className="font-bold text-slate-900 mb-2">Butuh bantuan?</h3>
          <p className="text-sm text-slate-500 mb-4 leading-relaxed">
            Hubungi hotline {BRAND.hotline} atau WhatsApp untuk konfirmasi jadwal dan arah lokasi.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600"
          >
            Hubungi kami <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <CreditCard className="text-blue-900 flex-shrink-0 mt-0.5" size={18} />
          <p className="text-sm text-blue-950 leading-relaxed">
            Siapkan metode pembayaran / kartu asuransi di admisi. Pembayaran digital penuh akan
            tersedia setelah backend aktif.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center gap-2 bg-blue-900 text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-blue-800 transition-colors flex-shrink-0"
        >
          Buka Portal Pasien
        </Link>
      </div>
    </InfoPageShell>
  )
}
