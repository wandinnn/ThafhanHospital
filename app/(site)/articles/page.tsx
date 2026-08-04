import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'

const ARTICLES = [
  {
    category: 'Ginjal',
    title: 'ESWL: Prosedur Pemecah Batu Ginjal Tanpa Operasi',
    date: '10 Jun 2026',
  },
  {
    category: 'Jantung',
    title: 'MICS: Operasi Jantung Minimal Invasif dengan Pemulihan Cepat',
    date: '8 Jun 2026',
  },
  {
    category: 'Onkologi',
    title: 'Deteksi Dini Kanker Payudara: Kapan Harus Mammografi?',
    date: '5 Jun 2026',
  },
  {
    category: 'Gaya Hidup',
    title: 'Checklist MCU Tahunan untuk Usia 30–50 Tahun',
    date: '1 Jun 2026',
  },
]

export default function ArticlesPage() {
  return (
    <InfoPageShell
      eyebrow="Healthpedia"
      title="Artikel Kesehatan"
      description="Edukasi kesehatan yang ringkas dan dapat ditindaklanjuti — ditulis untuk membantu pasien membuat keputusan lebih baik."
      ctaHref="/symptom-checker"
      ctaLabel="Coba Symptom Checker"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ARTICLES.map((article) => (
          <article
            key={article.title}
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm"
          >
            <span className="inline-block text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full mb-3">
              {article.category}
            </span>
            <h2 className="text-lg font-bold text-slate-900 mb-3 leading-snug">{article.title}</h2>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={12} />
                {article.date}
              </span>
              <Link href="/contact" className="font-semibold text-teal-600 inline-flex items-center gap-1">
                Baca nanti <ArrowRight size={12} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </InfoPageShell>
  )
}
