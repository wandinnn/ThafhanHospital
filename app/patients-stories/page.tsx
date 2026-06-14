'use client'

import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ChevronRight, Star, Stethoscope } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface PatientStory {
  id: number
  name: string
  initials: string
  avatarColor: string
  tag: string
  rating: number
  testimonial: string
  doctor: string
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PATIENT_STORIES: PatientStory[] = [
  {
    id: 1,
    name: 'Hendra Wijaya',
    initials: 'HW',
    avatarColor: 'from-blue-400 to-blue-600',
    tag: 'Pasien Pasca Transplantasi Ginjal',
    rating: 5,
    testimonial:
      'Saya sudah hampir menyerah saat didiagnosis gagal ginjal kronis. Tim nefrologi ThafhanHospital memberikan harapan baru dan kini saya bisa beraktivitas normal kembali bersama keluarga.',
    doctor: 'Prof. Dr. dr. Endang Susalit, SpPD-KGH',
  },
  {
    id: 2,
    name: 'Sari Pratiwi',
    initials: 'SP',
    avatarColor: 'from-pink-400 to-rose-500',
    tag: 'Alumni Program IVF Kelahiran Bayi',
    rating: 5,
    testimonial:
      'Setelah menanti cukup lama, program fertilitas di ThafhanHospital membantu kami akhirnya memiliki momongan. Pendampingan dokter sangat sabar, hangat, dan informatif di setiap tahapnya.',
    doctor: 'dr. Putri Dea Karimah, B.Med.Sc, Sp.OG',
  },
  {
    id: 3,
    name: 'Bambang Setiawan',
    initials: 'BS',
    avatarColor: 'from-red-400 to-red-600',
    tag: 'Pasien Pasca Operasi Jantung',
    rating: 5,
    testimonial:
      'Prosedur intervensi jantung dengan metode minim sayatan berjalan sangat lancar. Pemulihan saya jauh lebih cepat dari yang saya bayangkan, dan tim perawat sangat perhatian.',
    doctor: 'dr. Bambang Harsono, Sp.JP (K)',
  },
  {
    id: 4,
    name: 'Maya Anggraini',
    initials: 'MA',
    avatarColor: 'from-purple-400 to-purple-600',
    tag: 'Pasien Skrining Kanker Payudara',
    rating: 5,
    testimonial:
      'Deteksi dini melalui program skrining di ThafhanHospital sangat membantu menemukan kondisi saya lebih awal. Prosesnya cepat, nyaman, dan hasilnya dijelaskan dengan sangat jelas.',
    doctor: 'dr. Sinta Marlina, Sp.Onk (K)',
  },
  {
    id: 5,
    name: 'Rudi Hartono',
    initials: 'RH',
    avatarColor: 'from-amber-400 to-orange-500',
    tag: 'Pasien Pasca Operasi Tulang Belakang',
    rating: 4,
    testimonial:
      'Setelah bertahun-tahun hidup dengan nyeri punggung kronis, operasi tulang belakang minim invasif di ThafhanHospital benar-benar mengubah kualitas hidup saya sehari-hari.',
    doctor: 'dr. Starifulkani Arif, Sp.OT (K) Spine',
  },
  {
    id: 6,
    name: 'Dewi Lestari',
    initials: 'DL',
    avatarColor: 'from-teal-400 to-emerald-500',
    tag: 'Ibu dari Pasien Anak dengan Kelainan Jantung Bawaan',
    rating: 5,
    testimonial:
      'Anak kami didiagnosis kelainan jantung bawaan sejak lahir. Berkat penanganan tim kardiologi anak ThafhanHospital, anak kami sekarang tumbuh sehat dan aktif seperti anak-anak lainnya.',
    doctor: 'dr. Yoga Pranata, Sp.JP (K) — Kardiologi Anak',
  },
]

// ─── Star Rating Sub-Component ─────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}
        />
      ))}
    </div>
  )
}

// ─── Story Card Sub-Component ──────────────────────────────────────────────
function StoryCard({ story }: { story: PatientStory }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${story.avatarColor} rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0`}>
          {story.initials}
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">{story.name}</h3>
          <span className="inline-block mt-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            {story.tag}
          </span>
        </div>
      </div>

      <StarRating rating={story.rating} />

      <p className="text-sm text-slate-600 leading-relaxed mt-3 mb-4">
        &ldquo;{story.testimonial}&rdquo;
      </p>

      <div className="border-t border-slate-100 pt-3 flex items-center gap-2">
        <Stethoscope size={13} className="text-blue-900 flex-shrink-0" />
        <span className="text-xs font-semibold text-blue-900">{story.doctor}</span>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function PatientsStoriesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* ─── Page Header ──────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
          <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
            <Link href="/" className="hover:text-blue-900">Beranda</Link>
            <ChevronRight size={12} />
            <span className="text-slate-700 font-medium">Kata Pasien</span>
          </p>
          <h1 className="text-3xl font-black text-slate-900">Kata Pasien</h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            Cerita nyata dari para pasien yang telah merasakan langsung kualitas pelayanan
            dan keberhasilan penanganan medis di ThafhanHospital.
          </p>
        </div>
      </div>

      {/* ─── Masonry Grid ─────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {PATIENT_STORIES.map((story) => (
            <div key={story.id} className="break-inside-avoid mb-5">
              <StoryCard story={story} />
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}