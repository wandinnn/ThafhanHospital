import Link from 'next/link'
import { Pill, Truck, ShieldCheck, Clock } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'

export default function PharmacyPage() {
  return (
    <InfoPageShell
      eyebrow="E-Pharmacy"
      title="Farmasi Digital ThafhanHospital"
      description="Fondasi halaman e-pharmacy untuk resep dokter, pengiriman obat, dan pengingat konsumsi. Checkout & katalog penuh menyusul setelah backend siap."
      ctaHref="/dashboard"
      ctaLabel="Masuk Portal Pasien"
    >
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 mb-6 text-sm text-slate-600">
        Status: <strong className="text-slate-900">Preview FE</strong> — katalog obat, resep digital,
        dan pembayaran penuh akan diaktifkan setelah backend siap. Sementara gunakan apotek cabang
        atau buat janji dokter.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {[
          {
            icon: <Pill size={20} />,
            title: 'Resep Digital',
            desc: 'Terima resep dari dokter rawat jalan atau telekonsultasi.',
          },
          {
            icon: <Truck size={20} />,
            title: 'Pengiriman',
            desc: 'Antar obat ke rumah untuk area terpilih di sekitar cabang.',
          },
          {
            icon: <ShieldCheck size={20} />,
            title: 'Obat Asli',
            desc: 'Distribusi resmi melalui apotek jaringan rumah sakit.',
          },
          {
            icon: <Clock size={20} />,
            title: 'Reminder',
            desc: 'Pengingat jadwal minum obat via WhatsApp (tahap berikutnya).',
          },
        ].map((item) => (
          <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-4">
              {item.icon}
            </div>
            <h2 className="font-bold text-slate-900 mb-2">{item.title}</h2>
            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 mb-1">Butuh obat sekarang?</h3>
          <p className="text-sm text-slate-500">
            Sementara ini hubungi apotek cabang atau buat janji konsultasi dokter.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/hospitals"
            className="px-4 py-2.5 rounded-full text-sm font-semibold border border-slate-200 text-slate-700 hover:border-blue-300"
          >
            Cari Cabang
          </Link>
          <Link
            href="/appointments/new"
            className="px-4 py-2.5 rounded-full text-sm font-semibold bg-blue-900 text-white hover:bg-blue-800"
          >
            Buat Janji
          </Link>
        </div>
      </div>
    </InfoPageShell>
  )
}
