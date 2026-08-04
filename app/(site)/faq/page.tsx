import Link from 'next/link'
import InfoPageShell from '@/components/ui/InfoPageShell'

const FAQS = [
  {
    q: 'Bagaimana cara membuat janji temu dokter?',
    a: 'Buka menu Cari Dokter atau Buat Janji, pilih cabang, spesialisasi, dokter, tanggal, dan slot waktu. Konfirmasi akan tersedia penuh setelah backend aktif.',
  },
  {
    q: 'Apakah saya bisa melihat hasil lab online?',
    a: 'Ya. Setelah login Portal Pasien, hasil lab dan radiologi dapat diunduh dari menu Rekam Medis.',
  },
  {
    q: 'Apakah Symptom Checker menggantikan diagnosis dokter?',
    a: 'Tidak. Fitur ini hanya membantu orientasi awal dan bukan diagnosis medis. Segera ke IGD jika ada gejala darurat.',
  },
  {
    q: 'Bagaimana cara donor darah?',
    a: 'Kunjungi halaman Bank Darah untuk melihat jadwal dan syarat, lalu hubungi koordinator donor melalui halaman Kontak.',
  },
]

export default function FaqPage() {
  return (
    <InfoPageShell
      eyebrow="Pusat Bantuan"
      title="FAQ & Kebijakan"
      description="Jawaban singkat untuk pertanyaan yang paling sering diajukan pasien dan keluarga."
      ctaHref="/contact"
      ctaLabel="Masih butuh bantuan?"
    >
      <div className="space-y-4 mb-10">
        {FAQS.map((item) => (
          <details
            key={item.q}
            className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm group"
          >
            <summary className="font-bold text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
              {item.q}
              <span className="text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8">
        <h2 className="text-xl font-black mb-2">Syarat, Ketentuan & Privasi</h2>
        <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-3xl">
          Versi lengkap kebijakan privasi dan syarat layanan akan dipublikasikan sebelum peluncuran
          backend, termasuk pengelolaan data rekam medis sesuai prinsip perlindungan data pribadi.
        </p>
        <Link href="/contact" className="text-sm font-semibold text-teal-300 hover:text-teal-200">
          Hubungi tim legal/compliance →
        </Link>
      </div>
    </InfoPageShell>
  )
}
