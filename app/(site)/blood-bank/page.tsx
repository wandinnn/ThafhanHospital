import Link from 'next/link'
import {
  Droplet,
  CalendarDays,
  MapPin,
  HeartHandshake,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { HOSPITAL_BRANCHES } from '@/lib/constants'

const BLOOD_STOCK = [
  { type: 'A+', status: 'Tersedia', tone: 'text-emerald-700 bg-emerald-50' },
  { type: 'A-', status: 'Terbatas', tone: 'text-amber-700 bg-amber-50' },
  { type: 'B+', status: 'Tersedia', tone: 'text-emerald-700 bg-emerald-50' },
  { type: 'B-', status: 'Kritis', tone: 'text-rose-700 bg-rose-50' },
  { type: 'AB+', status: 'Tersedia', tone: 'text-emerald-700 bg-emerald-50' },
  { type: 'AB-', status: 'Terbatas', tone: 'text-amber-700 bg-amber-50' },
  { type: 'O+', status: 'Tersedia', tone: 'text-emerald-700 bg-emerald-50' },
  { type: 'O-', status: 'Kritis', tone: 'text-rose-700 bg-rose-50' },
]

export default function BloodBankPage() {
  return (
    <InfoPageShell
      eyebrow="Donor & Transfusi"
      title="Bank Darah ThafhanHospital"
      description="Informasi stok golongan darah, jadwal donor, dan layanan transfusi di jaringan cabang kami. Status di bawah bersifat ilustratif untuk fondasi FE."
      ctaHref="/contact"
      ctaLabel="Hubungi Koordinator Donor"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {BLOOD_STOCK.map((item) => (
          <div
            key={item.type}
            className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm text-center"
          >
            <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
              <Droplet size={22} />
            </div>
            <p className="text-2xl font-black text-slate-900 mb-2">{item.type}</p>
            <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${item.tone}`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <CalendarDays className="text-blue-900 mb-4" size={22} />
          <h2 className="font-bold text-slate-900 mb-2">Jadwal Donor Rutin</h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-4">
            Setiap Sabtu pukul 08.00–12.00 di cabang utama. Pendaftaran walk-in atau via WhatsApp.
          </p>
          <Link href="/contact" className="text-sm font-semibold text-teal-600 inline-flex items-center gap-1">
            Daftar donor <ArrowRight size={13} />
          </Link>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <MapPin className="text-blue-900 mb-4" size={22} />
          <h2 className="font-bold text-slate-900 mb-2">Lokasi Layanan</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            {HOSPITAL_BRANCHES.slice(0, 4).map((branch) => (
              <li key={branch}>{branch}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <HeartHandshake className="text-blue-900 mb-4" size={22} />
          <h2 className="font-bold text-slate-900 mb-2">Syarat Donor</h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-4">
            <li>Usia 17–65 tahun</li>
            <li>Berat badan minimal 45 kg</li>
            <li>Sehat jasmani & rohani</li>
            <li>Interval donor minimal 3 bulan</li>
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex gap-3">
        <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
        <p className="text-sm text-amber-900 leading-relaxed">
          Informasi stok bersifat contoh UI. Integrasi real-time dengan sistem bank darah akan
          ditambahkan pada tahap backend.
        </p>
      </div>
    </InfoPageShell>
  )
}
