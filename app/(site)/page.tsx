'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import AdvancedHealthCalculator from '@/components/widgets/AdvancedHealthCalculator'
import {
  UserCheck,
  HeartPulse,
  ClipboardCheck,
  Home,
  Activity,
  ShieldAlert,
  ChevronRight,
  ArrowRight,
  ChevronLeft,
  Calendar,
  Microscope,
  Scan,
  Search,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
type SearchCategory = 'Semua' | 'Dokter' | 'Lokasi'

interface QuickAction {
  icon: React.ReactNode
  label: string
  href: string
}

interface Stat {
  number: string
  label: string
}

interface SolutionCard {
  icon: React.ReactNode
  number: string
  title: string
  desc: string
}

interface PromoCard {
  tag: string
  title: string
  subtitle: string
  price: string
  discount: string
  code: string
  emoji: string
  gradient: string
}

interface BlogCard {
  category: string
  title: string
  date: string
  color: string
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const quickActions: QuickAction[] = [
  { icon: <UserCheck size={26} className="text-blue-900" />, label: 'Cari Dokter', href: '/find-doctor' },
  { icon: <HeartPulse size={26} className="text-blue-900" />, label: 'Layanan Unggulan', href: '/specialties' },
  { icon: <ClipboardCheck size={26} className="text-blue-900" />, label: 'Medical Check Up', href: '/services' },
  { icon: <Home size={26} className="text-blue-900" />, label: 'Thafhan Homecare', href: '/services' },
  { icon: <Activity size={26} className="text-blue-900" />, label: 'Lab', href: '/services' },
  { icon: <ShieldAlert size={26} className="text-blue-900" />, label: 'Radiologi', href: '/services' },
]

const stats: Stat[] = [
  { number: '3', label: 'Cabang: Jakarta, Cikarang, Bandung' },
  { number: '12.5K+', label: 'Tenaga Medis Profesional' },
  { number: '400+', label: 'Mitra Asuransi Kesehatan' },
  { number: '10M+', label: 'Pasien Dilayani & Terpelihara' },
]

const solutions: SolutionCard[] = [
  {
    icon: <UserCheck size={28} className="text-white" strokeWidth={1.5} />,
    number: '250+',
    title: 'Spesialisasi & Subspesialisasi',
    desc: 'Tim dokter spesialis terlengkap siap menangani berbagai kondisi medis Anda.',
  },
  {
    icon: <Microscope size={28} className="text-white" strokeWidth={1.5} />,
    number: '300+',
    title: 'Tes Laboratorium Klinis',
    desc: 'Fasilitas laboratorium berteknologi tinggi dengan akreditasi internasional.',
  },
  {
    icon: <Scan size={28} className="text-white" strokeWidth={1.5} />,
    number: '200+',
    title: 'Pemeriksaan Radiologi Diagnostik',
    desc: 'Pencitraan medis presisi dengan peralatan MRI, CT-Scan, dan PET-Scan terbaru.',
  },
  {
    icon: <HeartPulse size={28} className="text-white" strokeWidth={1.5} />,
    number: '150+',
    title: 'Prosedur Bedah Minimal Invasif',
    desc: 'Operasi dengan metode laparoskopi dan robotik untuk pemulihan lebih cepat.',
  },
  {
    icon: <ShieldAlert size={28} className="text-white" strokeWidth={1.5} />,
    number: '24/7',
    title: 'Layanan Gawat Darurat',
    desc: 'Unit gawat darurat siaga penuh dengan respons cepat di seluruh cabang.',
  },
]

const promos: PromoCard[] = [
  {
    tag: 'Kesehatan Jantung', title: 'Paket Skrining Jantung Komprehensif',
    subtitle: 'ECG + Echo + Lab Panel ❤️', price: 'Mulai dari Rp1.600.000',
    discount: 'Hemat 20%', code: 'JANTUNG10', emoji: '❤️',
    gradient: 'from-blue-100 to-sky-50',
  },
  {
    tag: 'Program Kesuburan', title: 'Konsultasi IVF & Fertilitas',
    subtitle: 'Konsultasi + USG + Lab Hormonal 🎁', price: 'Mulai dari Rp2.400.000',
    discount: 'Hemat 20%', code: 'FERTILITY20', emoji: '🌸',
    gradient: 'from-pink-100 to-rose-50',
  },
  {
    tag: 'Kesehatan Keluarga', title: 'Paket Medical Check Up Keluarga',
    subtitle: 'Berlaku untuk 4 anggota keluarga 🎁', price: 'Mulai dari Rp3.200.000',
    discount: 'Hemat 25%', code: 'KELUARGA20', emoji: '👨‍👩‍👧‍👦',
    gradient: 'from-emerald-100 to-teal-50',
  },
  {
    tag: 'Kesehatan Wanita', title: 'Paket Skrining Kanker Serviks',
    subtitle: 'Pap Smear + HPV Test + Konsultasi', price: 'Mulai dari Rp850.000',
    discount: 'Hemat 15%', code: 'WANITA15', emoji: '🌺',
    gradient: 'from-purple-100 to-violet-50',
  },
]

const blogArticles: BlogCard[] = [
  { category: 'Ginjal', title: 'ESWL: Prosedur Pemecah Batu Ginjal Tanpa Operasi', date: '10 Jun 2026', color: 'bg-blue-500' },
  { category: 'Jantung', title: 'MICS: Operasi Jantung Minimal Invasif dengan Pemulihan Cepat', date: '8 Jun 2026', color: 'bg-red-500' },
  { category: 'Onkologi', title: 'Deteksi Dini Kanker Payudara: Kapan Harus Mammografi?', date: '5 Jun 2026', color: 'bg-pink-500' },
]

const blogCategories = ['Semua Artikel', 'Kesehatan Tubuh', 'Kecantikan', 'Ibu dan Anak', 'Pola Hidup Sehat', 'Kesehatan Mental']
const healthTopics = ['Alergi', 'Gangguan Kecemasan', 'Diet Sehat', 'Anak', 'Wajah', 'Covid']

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const router = useRouter()
  const [searchCategory, setSearchCategory] = useState<SearchCategory>('Semua')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeBlogFilter, setActiveBlogFilter] = useState('Semua Artikel')

  const goSearch = (query?: string) => {
    const q = (query ?? searchQuery).trim()
    if (searchCategory === 'Lokasi') {
      router.push(q ? `/hospitals` : '/hospitals')
      return
    }
    router.push(q ? `/find-doctor?q=${encodeURIComponent(q)}` : '/find-doctor')
  }

  const onSearchSubmit = (e: FormEvent) => {
    e.preventDefault()
    goSearch()
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── HERO ── */}
      <section
        className="min-h-[580px] relative w-full flex items-center bg-cover bg-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #0c4a6e 40%, #134e4a 100%)' }}
      >
        <div className="bg-black/40 absolute inset-0" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-20 w-40 h-40 border-4 border-white rounded-full" />
          <div className="absolute bottom-20 right-40 w-20 h-20 border-2 border-white rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 w-full py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-white/20">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Tersedia 24/7 — Jakarta, Cikarang & Bandung
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-2xl">
              Selamat Datang di <span className="text-teal-400">ThafhanHospital,</span>{' '}
              <span className="font-serif italic text-white/90">Kesembuhan Anda Menjadi Prioritas Kami.</span>
            </h1>
            <p className="text-white/75 text-base leading-relaxed max-w-lg mb-8">
              Layanan kesehatan bertaraf internasional dengan dokter spesialis terbaik, teknologi medis terkini,
              dan pengalaman perawatan yang berpusat pada pasien.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/find-doctor" className="bg-teal-500 hover:bg-teal-400 text-white font-bold px-6 py-3 rounded-full text-sm transition-all shadow-lg">
                Cari Dokter Sekarang
              </Link>
              <Link href="/appointments/new" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full text-sm border border-white/30 transition-all backdrop-blur-sm">
                Buat Janji Temu
              </Link>
            </div>
          </div>

          <div className="relative">
            {/* Floating Search Widget */}
            <form
              onSubmit={onSearchSubmit}
              className="bg-white rounded-2xl p-6 shadow-2xl max-w-md w-full border border-slate-100"
            >
            <h3 className="text-sm font-bold text-slate-800 mb-4">Temukan Layanan Anda</h3>
            <div className="flex gap-2 mb-4">
              {(['Semua', 'Dokter', 'Lokasi'] as SearchCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSearchCategory(cat)}
                  className={`flex-1 py-2 rounded-full text-xs font-semibold transition-all ${
                    searchCategory === cat
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative mb-4">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  searchCategory === 'Lokasi'
                    ? 'Cari cabang Jakarta, Cikarang, Bandung...'
                    : 'Ketik nama dokter atau spesialisasi...'
                }
                className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:border-emerald-400 transition-colors"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {['Dokter Umum', 'Diva', 'Bandung', 'Jakarta', 'Cikarang'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setSearchQuery(tag)
                    if (tag === 'Jakarta' || tag === 'Cikarang' || tag === 'Bandung') {
                      setSearchCategory('Lokasi')
                      router.push('/hospitals')
                    } else {
                      setSearchCategory('Dokter')
                      goSearch(tag)
                    }
                  }}
                  className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="w-full mt-4 bg-blue-900 hover:bg-blue-800 text-white text-sm font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              Cari Sekarang <ArrowRight size={15} />
            </button>
            </form>

            <div className="pointer-events-none absolute left-[calc(28rem+5rem)] top-1/2 hidden w-[320px] -translate-y-1/2 md:block">
              <div className="hero-brand-logo relative w-full opacity-[0.46]">
                <div className="hero-brand-halo absolute inset-[8%] rounded-full" aria-hidden="true" />
                <Image
                  src="/branding/thafhan-logo.png"
                  alt="Logo ThafhanHospital"
                  width={400}
                  height={455}
                  priority
                  className="relative z-10 w-full h-auto object-contain drop-shadow-[0_24px_42px_rgba(0,0,0,0.22)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK ACTION CARDS ── */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 lg:px-8 -mt-6">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="bg-white rounded-2xl p-5 shadow-xl border border-slate-100/80 hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col justify-between group min-h-[120px]"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
                {action.icon}
              </div>
              <div className="flex items-end justify-between">
                <span className="text-xs font-bold text-slate-800 leading-tight">{action.label}</span>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-900 transition-colors flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── STATS STRIP ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="py-4">
                <div className="text-4xl font-black text-blue-950 mb-2">{stat.number}</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider max-w-[160px] mx-auto leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUE PROPOSITION ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-1">
            <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5">
              Pencapaian Klinis
            </span>
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight leading-snug mb-6">
              Ketika Pengalaman Bertemu Kepedulian
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Selama lebih dari dua dekade, ThafhanHospital telah menjadi garda terdepan dalam inovasi medis Indonesia.
            </p>
            <Link href="/specialties" className="inline-flex items-center gap-2 text-blue-900 font-semibold text-sm hover:text-teal-600 transition-colors">
              Pelajari Perjalanan Kami <ArrowRight size={15} />
            </Link>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { img: 'from-pink-400 to-rose-600', badge: 'Program IVF', stat: '200+', title: 'Kelahiran Bayi Sukses', desc: 'Program fertilitas dengan tingkat keberhasilan tertinggi menggunakan teknologi IVF terkini.', icon: '🍼' },
              { img: 'from-blue-500 to-blue-700', badge: 'Transplantasi Ginjal', stat: '470+', title: 'Operasi Transplantasi Berhasil', desc: 'Tim nefrologi terpadu dengan rekam jejak operasi transplantasi ginjal terpercaya 15 tahun.', icon: '🫁' },
              { img: 'from-red-500 to-red-700', badge: 'Intervensi Jantung', stat: '3.7K+', title: 'Prosedur PCI Jantung / Tahun', desc: 'Pusat jantung terpadu dengan angiografi, kateterisasi, dan rehabilitasi kardiak komprehensif.', icon: '❤️' },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:-translate-y-1 transition-all duration-300 group">
                <div className={`bg-gradient-to-br ${card.img} h-40 flex items-center justify-center text-4xl relative overflow-hidden`}>
                  <span>{card.icon}</span>
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute top-3 left-3 bg-white/90 text-slate-800 text-xs font-bold px-2.5 py-1 rounded-full">
                    {card.badge}
                  </span>
                </div>
                <div className="p-5">
                  <div className="text-2xl font-black text-blue-900 mb-1">{card.stat}</div>
                  <h4 className="text-sm font-bold text-slate-800 mb-2">{card.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{card.desc}</p>
                  <button className="mt-3 text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                    Selengkapnya <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS SLIDER ── */}
      <section className="bg-slate-100/60 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-900/60 block mb-2">Solusi Kami</span>
              <h2 className="text-3xl font-black text-slate-900">Layanan Komprehensif</h2>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:border-blue-900 hover:text-blue-900 transition-all shadow-sm">
                <ChevronLeft size={16} />
              </button>
              <button className="w-9 h-9 bg-blue-900 rounded-full flex items-center justify-center text-white hover:bg-blue-800 transition-all shadow-sm">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {solutions.map((sol) => (
              <div key={sol.title} className="bg-blue-900 text-white rounded-2xl p-8 min-w-[280px] shadow-lg hover:bg-blue-950 transition-all cursor-pointer flex-shrink-0 group">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-white/20 transition-colors">
                  {sol.icon}
                </div>
                <div className="text-4xl font-black text-white mb-2">{sol.number}</div>
                <h4 className="text-sm font-bold text-white mb-3 leading-snug">{sol.title}</h4>
                <p className="text-xs text-blue-200 leading-relaxed mb-5">{sol.desc}</p>
                <button className="w-8 h-8 bg-white/10 hover:bg-teal-500 rounded-full flex items-center justify-center transition-colors">
                  <ArrowRight size={14} className="text-white" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL BANNER ── */}
      <section
        className="relative py-24 min-h-[400px] flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0c4a6e 100%)' }}
      >
        <div className="bg-gradient-to-r from-black/80 via-black/50 to-transparent absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 w-full">
          <div className="max-w-2xl">
            <div className="text-6xl text-white/20 font-serif mb-4 leading-none">&ldquo;</div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
              Perjuangan Hendra Melawan Penyakit Ginjal Turunan.
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mb-8 max-w-lg">
              &ldquo;Saya sudah menyerah. Tapi tim dokter ThafhanHospital tidak pernah berhenti berjuang bersama saya. Hari ini, saya hidup normal berkat transplantasi ginjal yang berhasil.&rdquo;
            </p>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 w-fit mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Activity size={16} className="text-white" />
              </div>
              <div>
                <p className="text-white text-xs font-bold">Tim medis ThafhanHospital</p>
                <p className="text-blue-200 text-xs">Pendampingan klinis pasien transplantasi ginjal</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/patients-stories" className="text-white font-semibold text-sm hover:text-teal-400 transition-colors flex items-center gap-2">
                Baca Selengkapnya <ArrowRight size={14} />
              </Link>
              <Link href="/patients-stories" className="text-white/60 font-medium text-sm hover:text-white transition-colors">
                Lihat Semua Cerita
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── HEALTH CALCULATOR ── */}
      <AdvancedHealthCalculator />

      {/* ── HEALTHPEDIA BLOG ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-black text-slate-900 mb-1">Berita &amp;</h2>
              <h2 className="text-2xl font-black text-blue-900 mb-6">Healthpedia</h2>
              <div className="space-y-1">
                {healthTopics.map((topic) => (
                  <Link key={topic} href="/articles" className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-900 transition-all group">
                    {topic}
                    <ChevronRight size={13} className="text-slate-300 group-hover:text-blue-900 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="flex flex-wrap gap-2 mb-7">
                {blogCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveBlogFilter(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      activeBlogFilter === cat ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {blogArticles.map((article) => (
                  <div key={article.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:-translate-y-1 transition-all duration-300 group">
                    <div className={`${article.color} h-36 flex items-center justify-center relative`}>
                      <Activity size={36} className="text-white/40" strokeWidth={1.5} />
                      <span className="absolute top-3 left-3 bg-white text-xs font-bold text-slate-700 px-2.5 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="text-sm font-bold text-slate-800 leading-snug mb-3 line-clamp-2">{article.title}</h4>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <Calendar size={11} />
                          <span>{article.date}</span>
                        </div>
                        <Link href="/articles" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                          Selengkapnya <ArrowRight size={11} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROMO CAROUSEL ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900">Promo</h2>
            <Link href="/services" className="text-sm font-semibold text-blue-900 hover:text-teal-600 flex items-center gap-1 transition-colors">
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide">
            {promos.map((promo) => (
              <div key={promo.code} className={`bg-gradient-to-br ${promo.gradient} rounded-2xl p-6 min-w-[280px] border border-white shadow-sm flex-shrink-0 hover:-translate-y-1 transition-all duration-300 cursor-pointer`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-600 bg-white/70 px-2.5 py-1 rounded-full">{promo.tag}</span>
                  <span className="text-xl">{promo.emoji}</span>
                </div>
                <h4 className="text-sm font-black text-slate-800 mb-1 leading-snug">{promo.title}</h4>
                <p className="text-xs text-slate-600 mb-4">{promo.subtitle}</p>
                <div className="bg-white/60 rounded-xl p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-800">{promo.price}</p>
                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{promo.discount}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 border-2 border-dashed border-slate-300 rounded-lg px-3 py-1.5 text-center">
                    <span className="text-xs font-black text-slate-700 tracking-widest">{promo.code}</span>
                  </div>
                  <button className="bg-blue-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-800 transition-colors">
                    Salin
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 px-4 bg-blue-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4">Siap untuk Konsultasi Kesehatan?</h2>
          <p className="text-blue-200 text-sm mb-8 max-w-lg mx-auto">
            Buat janji temu dengan dokter spesialis pilihan Anda. Mudah, cepat, dan tersedia kapan saja.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointments/new" className="bg-teal-500 hover:bg-teal-400 text-white font-black px-8 py-3.5 rounded-full text-sm tracking-wider transition-all shadow-lg">
              BUAT JANJI SEKARANG
            </Link>
            <Link href="/find-doctor" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-full text-sm border border-white/30 transition-all">
              Cari Dokter
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}