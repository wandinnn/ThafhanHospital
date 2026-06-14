'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  ChevronLeft,
  ChevronRight,
  Ambulance,
  Activity,
  HeartPulse,
  BedDouble,
  Stethoscope,
  ShoppingBag,
  Dumbbell,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface GalleryItem {
  id: string
  name: string
  gradient: string
  icon: React.ReactNode
}

interface InfraCategory {
  title: string
  icon: React.ReactNode
  items: string[]
}

// ─── Data: Mosaic Gallery ───────────────────────────────────────────────────
const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'igd',
    name: 'Instalasi Gawat Darurat (IGD)',
    gradient: 'from-red-500 to-rose-700',
    icon: <HeartPulse size={56} className="text-white" strokeWidth={1.5} />,
  },
  {
    id: 'ambulans-luar',
    name: 'Armada Ambulans Medis Luar 24 Jam',
    gradient: 'from-blue-500 to-blue-800',
    icon: <Ambulance size={40} className="text-white" strokeWidth={1.5} />,
  },
  {
    id: 'ambulans-hiace',
    name: 'Ambulans Transportasi Intensif (Hiace)',
    gradient: 'from-sky-500 to-blue-700',
    icon: <Ambulance size={40} className="text-white" strokeWidth={1.5} />,
  },
  {
    id: 'ambulans-interior',
    name: 'Interior Penanganan Darurat Ambulans',
    gradient: 'from-cyan-500 to-teal-700',
    icon: <Activity size={40} className="text-white" strokeWidth={1.5} />,
  },
  {
    id: 'ruang-kritis',
    name: 'Ruang Penanganan Kritis IGD',
    gradient: 'from-rose-500 to-red-700',
    icon: <BedDouble size={40} className="text-white" strokeWidth={1.5} />,
  },
  {
    id: 'bed-elit',
    name: 'Bed Pasien Gawat Darurat Kondisi Elit',
    gradient: 'from-indigo-500 to-blue-800',
    icon: <BedDouble size={40} className="text-white" strokeWidth={1.5} />,
  },
  {
    id: 'monitor-resusitasi',
    name: 'Alat Penunjang Monitor Resusitasi Jantung',
    gradient: 'from-emerald-500 to-teal-700',
    icon: <HeartPulse size={40} className="text-white" strokeWidth={1.5} />,
  },
]

const LEFT_STREAM = [1, 2, 3]
const RIGHT_STREAM = [4, 5, 6]

// ─── Data: Infrastructure Categories ────────────────────────────────────────
const INFRA_CATEGORIES: InfraCategory[] = [
  {
    title: 'Fasilitas Medis Unggulan',
    icon: <Stethoscope size={16} />,
    items: [
      'Instalasi Gawat Darurat (IGD) 24 Jam',
      'Laboratorium Klinik Terotomatisasi 24 Jam',
      'Apotek Utama Terintegrasi',
      'Poliklinik Rawat Jalan Eksekutif',
      'Pusat Radiologi & Pencitraan Nuklir Modern',
    ],
  },
  {
    title: 'Akomodasi Kamar Rawat Inap',
    icon: <BedDouble size={16} />,
    items: [
      'Kamar VVIP President Suite (Fasilitas Elit)',
      'Kamar Perawatan VIP Deluxe',
      'Kamar Perawatan Kelas 1, 2, dan 3 (Ekonomi Humanis Bersih)',
    ],
  },
  {
    title: 'Layanan Umum & Convenience',
    icon: <ShoppingBag size={16} />,
    items: [
      'Thafhan Premium Cafe & Bakery',
      'Minimarket Kesehatan 24 Jam',
      'ATM Center Multi-Bank',
      'Area Parkir Elektronik Luas Berbasis Manless Gate',
    ],
  },
  {
    title: 'Wellness & Sports Facilities',
    icon: <Dumbbell size={16} />,
    items: [
      'Lapangan Padel Internasional (Thafhan Padel Court)',
      'Healing Green Garden (Taman Terapi Terbuka)',
      'Pusat Rehabilitasi Medik & Fisioterapi Komprehensif',
    ],
  },
]

// ─── Gallery Thumbnail Sub-Component ────────────────────────────────────────
function GalleryThumb({
  item,
  active,
  onClick,
}: {
  item: GalleryItem
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative rounded-2xl overflow-hidden shadow-md min-h-[110px] lg:min-h-[176px] text-left transition-all duration-300 ${
        active ? 'ring-4 ring-emerald-400' : 'hover:-translate-y-1'
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
        <div className="opacity-40">{item.icon}</div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <span className="text-white text-xs font-bold leading-tight">{item.name}</span>
      </div>
    </button>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function FacilitiesPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeCategory, setActiveCategory] = useState(0)

  const total = GALLERY_ITEMS.length
  const active = GALLERY_ITEMS[activeIndex]

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total)
  const goNext = () => setActiveIndex((i) => (i + 1) % total)

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        {/* Breadcrumb & Heading */}
        <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
          <Link href="/" className="hover:text-blue-900">Beranda</Link>
          <ChevronRight size={12} />
          <span className="text-slate-700 font-medium">Fasilitas</span>
        </p>
        <h1 className="text-3xl md:text-4xl font-black text-blue-900 tracking-tight mb-8">
          Fasilitas &amp; Infrastruktur ThafhanHospital
        </h1>

        {/* ─── Asymmetric Mosaic Gallery ─────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-16">

          {/* Left Stream (25%) */}
          <div className="lg:col-span-1 grid grid-cols-1 grid-rows-3 gap-4 order-2 lg:order-1">
            {LEFT_STREAM.map((idx) => (
              <GalleryThumb
                key={GALLERY_ITEMS[idx].id}
                item={GALLERY_ITEMS[idx]}
                active={activeIndex === idx}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>

          {/* Center Main Focus Panel (50%) */}
          <div className="lg:col-span-2 order-1 lg:order-2 relative rounded-3xl overflow-hidden shadow-2xl min-h-[360px] lg:min-h-[560px]">
            <div className={`absolute inset-0 bg-gradient-to-br ${active.gradient} flex items-center justify-center transition-colors duration-500`}>
              <div className="opacity-30 scale-[2.5]">{active.icon}</div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Slider Controls */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Sebelumnya"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black text-white p-4 rounded-full hover:bg-slate-800 transition-colors z-10"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Selanjutnya"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black text-white p-4 rounded-full hover:bg-slate-800 transition-colors z-10"
            >
              <ChevronRight size={20} />
            </button>

            {/* Overlay Title Card */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-[5]">
              <span className="inline-block bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                Fasilitas Unggulan
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">
                {active.name}
              </h2>
            </div>
          </div>

          {/* Right Stream (25%) */}
          <div className="lg:col-span-1 grid grid-cols-1 grid-rows-3 gap-4 order-3">
            {RIGHT_STREAM.map((idx) => (
              <GalleryThumb
                key={GALLERY_ITEMS[idx].id}
                item={GALLERY_ITEMS[idx]}
                active={activeIndex === idx}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>

        {/* ─── Categorical Infrastructure Grid ───────────────────────── */}
        <div>
          <h2 className="text-2xl font-black text-slate-900 mb-6">Kategori Infrastruktur</h2>

          <div className="flex flex-wrap gap-2 mb-8">
            {INFRA_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.title}
                type="button"
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                  activeCategory === idx
                    ? 'bg-blue-900 text-white border-blue-900 shadow-md'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-900 hover:text-blue-900'
                }`}
              >
                {cat.icon}
                {cat.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INFRA_CATEGORIES[activeCategory].items.map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-900">
                  {INFRA_CATEGORIES[activeCategory].icon}
                </div>
                <span className="text-sm font-semibold text-slate-700 leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}