import Link from 'next/link'
import { Building2, Users, Award, MapPin } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow="Tentang Kami"
      title="ThafhanHospital International"
      description="Jaringan rumah sakit yang berfokus pada layanan klinis berkualitas, pengalaman pasien yang manusiawi, dan inovasi digital kesehatan di Indonesia."
      ctaHref="/hospitals"
      ctaLabel="Lihat Cabang Kami"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {[
          {
            icon: <Building2 size={22} />,
            title: '3 Cabang',
            desc: 'Jakarta, Cikarang, dan Bandung dengan standar pelayanan yang konsisten.',
          },
          {
            icon: <Users size={22} />,
            title: '12.5K+ Tenaga Medis',
            desc: 'Dokter spesialis, subspesialis, dan tenaga kesehatan terlatih.',
          },
          {
            icon: <Award size={22} />,
            title: 'Akreditasi Internasional',
            desc: 'Komitmen mutu klinis, keselamatan pasien, dan tata kelola.',
          },
        ].map((item) => (
          <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-4">
              {item.icon}
            </div>
            <h2 className="font-bold text-slate-900 mb-2">{item.title}</h2>
            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl p-8">
        <div className="flex items-start gap-3 mb-4">
          <MapPin className="text-teal-600 mt-1" size={18} />
          <div>
            <h2 className="text-xl font-black text-slate-900 mb-2">Visi singkat</h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
              Menjadi mitra kesehatan terpercaya yang menghubungkan keunggulan klinis dengan akses
              digital yang sederhana — dari pencarian dokter, janji temu, hingga portal pasien.
            </p>
          </div>
        </div>
        <Link href="/careers" className="text-sm font-semibold text-blue-900 hover:text-teal-600">
          Bergabung bersama kami →
        </Link>
      </div>
    </InfoPageShell>
  )
}
