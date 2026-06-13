'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  Search,
  Gift,
  ChevronRight,
  Heart,
  Star,
  GraduationCap,
  Baby,
  Sparkles,
  ArrowRight,
  Check,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface GiftCard {
  id: number
  name: string
  occasion: string
  description: string
  priceRange: string
  gradient: string
  accentColor: string
  textColor: string
  icon: React.ReactNode
  emoji: string
  badge?: string
  features: string[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const GIFT_CARDS: GiftCard[] = [
  {
    id: 1,
    name: 'Birthday Gift Card',
    occasion: 'Ulang Tahun',
    description: 'Rayakan momen spesial orang-orang terkasih dengan hadiah kesehatan terbaik.',
    priceRange: 'Rp100.000 - Rp5.000.000',
    gradient: 'from-amber-400 via-orange-400 to-pink-500',
    accentColor: 'bg-amber-50 border-amber-200',
    textColor: 'text-amber-600',
    icon: <Star size={32} className="text-white" strokeWidth={1.5} />,
    emoji: '🎂',
    badge: 'TERLARIS',
    features: ['Berlaku 1 tahun', 'Bisa digunakan semua cabang', 'Cetak fisik + digital'],
  },
  {
    id: 2,
    name: 'Gratitude Gift Card',
    occasion: 'Ucapan Terima Kasih',
    description: 'Ungkapkan rasa syukur dan terima kasih dengan cara yang bermakna dan penuh perhatian.',
    priceRange: 'Rp100.000 - Rp5.000.000',
    gradient: 'from-teal-400 via-cyan-500 to-blue-500',
    accentColor: 'bg-teal-50 border-teal-200',
    textColor: 'text-teal-600',
    icon: <Heart size={32} className="text-white" strokeWidth={1.5} />,
    emoji: '🙏',
    features: ['Berlaku 1 tahun', 'Bisa digunakan semua cabang', 'Desain premium'],
  },
  {
    id: 3,
    name: 'Congratulations Gift Card',
    occasion: 'Selamat & Sukses',
    description: 'Hadiah istimewa untuk merayakan pencapaian besar dalam hidup mereka.',
    priceRange: 'Rp100.000 - Rp5.000.000',
    gradient: 'from-violet-500 via-purple-500 to-indigo-600',
    accentColor: 'bg-violet-50 border-violet-200',
    textColor: 'text-violet-600',
    icon: <Sparkles size={32} className="text-white" strokeWidth={1.5} />,
    emoji: '🎉',
    badge: 'PREMIUM',
    features: ['Berlaku 1 tahun', 'Bisa digunakan semua cabang', 'Box gift tersedia'],
  },
  {
    id: 4,
    name: 'Graduation Gift Card',
    occasion: 'Wisuda & Kelulusan',
    description: 'Investasi kesehatan terbaik untuk awal perjalanan baru yang penuh potensi.',
    priceRange: 'Rp100.000 - Rp5.000.000',
    gradient: 'from-blue-600 via-blue-700 to-navy-800',
    accentColor: 'bg-blue-50 border-blue-200',
    textColor: 'text-blue-700',
    icon: <GraduationCap size={32} className="text-white" strokeWidth={1.5} />,
    emoji: '🎓',
    features: ['Berlaku 1 tahun', 'Bisa digunakan semua cabang', 'Kartu ucapan custom'],
  },
  {
    id: 5,
    name: "Mother's Day Gift Card",
    occasion: 'Hari Ibu',
    description: 'Hadiah spesial untuk ibu tercinta sebagai bentuk kasih sayang yang sesungguhnya.',
    priceRange: 'Rp100.000 - Rp5.000.000',
    gradient: 'from-rose-400 via-pink-500 to-fuchsia-500',
    accentColor: 'bg-rose-50 border-rose-200',
    textColor: 'text-rose-600',
    icon: <Heart size={32} className="text-white" fill="white" strokeWidth={0} />,
    emoji: '🌸',
    badge: 'ISTIMEWA',
    features: ['Berlaku 1 tahun', 'Bisa digunakan semua cabang', 'Bunga gratis'],
  },
  {
    id: 6,
    name: "New Baby Gift Card",
    occasion: 'Kelahiran Bayi',
    description: 'Sambut anggota keluarga baru dengan hadiah kesehatan terbaik untuk ibu dan bayi.',
    priceRange: 'Rp100.000 - Rp5.000.000',
    gradient: 'from-green-400 via-emerald-500 to-teal-600',
    accentColor: 'bg-green-50 border-green-200',
    textColor: 'text-green-600',
    icon: <Baby size={32} className="text-white" strokeWidth={1.5} />,
    emoji: '👶',
    features: ['Berlaku 1 tahun', 'Bisa digunakan semua cabang', 'Spesial untuk ibu & bayi'],
  },
]

const PRICE_DENOMINATION = [
  'Rp100.000', 'Rp200.000', 'Rp300.000', 'Rp500.000',
  'Rp750.000', 'Rp1.000.000', 'Rp2.000.000', 'Rp5.000.000',
]

// ─── Component ────────────────────────────────────────────────────────────────
export default function GiftCardPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCard, setSelectedCard] = useState<GiftCard | null>(null)
  const [selectedDenom, setSelectedDenom] = useState<string>('')
  const [purchaseSuccess, setPurchaseSuccess] = useState(false)

  const filtered = GIFT_CARDS.filter((g) =>
    g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.occasion.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (selectedCard && !purchaseSuccess) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-blue-900">Beranda</Link>
            <ChevronRight size={12} />
            <Link href="/services/gift-card" className="hover:text-blue-900">Gift Voucher</Link>
            <ChevronRight size={12} />
            <span className="text-slate-700 font-medium">{selectedCard.name}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card Preview */}
            <div>
              <div className={`bg-gradient-to-br ${selectedCard.gradient} rounded-3xl p-8 text-white shadow-2xl mb-4 aspect-video flex flex-col justify-between relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{selectedCard.emoji}</span>
                    <span className="text-xs font-black uppercase tracking-widest bg-white/20 px-2 py-1 rounded-full">
                      {selectedCard.occasion}
                    </span>
                  </div>
                  <p className="text-xs text-white/60 font-medium">ThafhanHospital Gift Card</p>
                </div>
                <div className="relative z-10">
                  <h2 className="text-2xl font-black">{selectedCard.name}</h2>
                  {selectedDenom && (
                    <p className="text-3xl font-black mt-1">{selectedDenom}</p>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className={`border rounded-2xl p-5 ${selectedCard.accentColor}`}>
                <h4 className="text-sm font-black text-slate-800 mb-3">Keuntungan</h4>
                <div className="space-y-2">
                  {selectedCard.features.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check size={11} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="text-sm text-slate-700">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Purchase Form */}
            <div className="bg-white rounded-3xl p-7 shadow-xl border border-slate-100">
              <h3 className="text-lg font-black text-slate-900 mb-1">{selectedCard.name}</h3>
              <p className="text-sm text-slate-500 mb-6">{selectedCard.description}</p>

              <div className="mb-5">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 block mb-3">
                  Pilih Nominal
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {PRICE_DENOMINATION.map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDenom(d)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedDenom === d
                          ? 'bg-blue-900 text-white border-blue-900 shadow-md'
                          : 'border-slate-200 text-slate-700 hover:border-blue-900 hover:text-blue-900'
                      }`}
                    >
                      {d.replace('Rp', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 block mb-2">
                  Nama Penerima
                </label>
                <input
                  type="text"
                  placeholder="Nama lengkap penerima..."
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-blue-900 transition-colors"
                />
              </div>

              <div className="mb-6">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 block mb-2">
                  Pesan Personal
                </label>
                <textarea
                  rows={3}
                  placeholder="Tulis pesan yang ingin disampaikan..."
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-blue-900 transition-colors resize-none"
                />
              </div>

              {selectedDenom && (
                <div className="bg-slate-50 rounded-xl p-4 mb-5 flex justify-between items-center">
                  <span className="text-sm text-slate-600">Total Pembayaran</span>
                  <span className="text-lg font-black text-blue-900">{selectedDenom}</span>
                </div>
              )}

              <button
                disabled={!selectedDenom}
                onClick={() => setPurchaseSuccess(true)}
                className={`w-full py-3.5 rounded-full font-black text-sm tracking-widest transition-all ${
                  selectedDenom
                    ? 'bg-teal-500 hover:bg-teal-400 text-white shadow-lg hover:shadow-xl hover:scale-105'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                BELI SEKARANG
              </button>
              <button
                onClick={() => setSelectedCard(null)}
                className="w-full mt-3 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors"
              >
                ← Kembali
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (purchaseSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="bg-white rounded-3xl p-12 shadow-2xl border border-slate-100 max-w-md w-full text-center">
            <div className="text-6xl mb-4">{selectedCard?.emoji}</div>
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={28} className="text-emerald-500" strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Pembelian Berhasil!</h2>
            <p className="text-slate-500 text-sm mb-6">
              Gift Card senilai <strong>{selectedDenom}</strong> telah berhasil dibeli. 
              Kode voucher akan dikirimkan ke email Anda.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 font-mono text-lg font-black text-blue-900 tracking-widest">
              TH-{Math.random().toString(36).substring(2, 10).toUpperCase()}
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-blue-900 text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-blue-800 transition-all"
            >
              Kembali ke Beranda <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* ─── Header Banner ──────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 overflow-hidden">
        {/* Texture overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
            backgroundSize: '20px 20px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            {/* Left: Text + Search */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                  <Gift size={16} className="text-white" />
                </div>
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
                  Gift Voucher
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                Gift <span className="text-amber-400">Voucher</span><br />ThafhanHospital
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-md">
                Berikan hadiah kesehatan terbaik untuk orang-orang yang Anda cintai.
                Voucher berlaku di seluruh 41+ cabang ThafhanHospital se-Indonesia.
              </p>

              {/* Search */}
              <div className="relative max-w-sm">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari Gift Voucher ThafhanHospital"
                  className="w-full bg-white/10 backdrop-blur border border-white/20 text-white placeholder-slate-400 rounded-full pl-10 pr-4 py-3 text-sm focus:border-amber-400 transition-colors"
                />
              </div>
            </div>

            {/* Right: 3D Gift Box Illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Gift box CSS art */}
                <div className="w-56 h-56 bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl shadow-2xl flex items-center justify-center relative overflow-hidden border-4 border-white/10">
                  {/* Ribbon vertical */}
                  <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-amber-500/80" />
                  {/* Ribbon horizontal */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-8 bg-amber-500/80" />
                  {/* Bow */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="w-16 h-10 bg-amber-400 rounded-full shadow-lg flex items-center justify-center">
                      <span className="text-xl">🎀</span>
                    </div>
                  </div>
                  <div className="relative z-10 text-center p-4">
                    <span className="text-4xl block mb-2">🎁</span>
                    <span className="text-white font-black text-xs uppercase tracking-widest">
                      ThafhanHospital Gift
                    </span>
                  </div>
                </div>
                {/* Floating badges */}
                <div className="absolute -top-2 -right-4 bg-emerald-500 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg">
                  Berlaku 1 Tahun ✓
                </div>
                <div className="absolute -bottom-2 -left-4 bg-amber-500 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg">
                  41+ Cabang ✓
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar ──────────────────────────────────────────────────── */}
      <div className="bg-blue-900 py-4">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { label: 'Jenis Voucher', value: '6+' },
              { label: 'Nominal Tersedia', value: '8 Pilihan' },
              { label: 'Berlaku di Cabang', value: '41+' },
              { label: 'Masa Berlaku', value: '1 Tahun' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Main Grid ──────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Pilih Gift Voucher</h2>
            <p className="text-sm text-slate-500 mt-1">
              {filtered.length} pilihan tersedia untuk berbagai momen spesial
            </p>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((card) => (
              <GiftCardTile key={card.id} card={card} onSelect={setSelectedCard} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Gift size={40} className="text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-semibold">Tidak ada voucher ditemukan</p>
          </div>
        )}
      </section>

      {/* ─── How It Works ───────────────────────────────────────────────── */}
      <section className="bg-white py-14 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-10">
            Cara Menggunakan Gift Voucher
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Pilih Voucher', desc: 'Tentukan tema dan nominal voucher yang sesuai', icon: '🎁' },
              { step: '02', title: 'Isi Data', desc: 'Masukkan nama penerima dan pesan personal', icon: '✍️' },
              { step: '03', title: 'Pembayaran', desc: 'Bayar dengan metode pembayaran pilihan Anda', icon: '💳' },
              { step: '04', title: 'Kirim & Gunakan', desc: 'Kode dikirim via email, langsung bisa digunakan', icon: '🏥' },
            ].map((s) => (
              <div key={s.step} className="text-center relative">
                <div className="text-3xl mb-3">{s.icon}</div>
                <div className="text-3xl font-black text-blue-900/10 absolute top-0 right-4">{s.step}</div>
                <h4 className="font-black text-slate-800 mb-1">{s.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

// ─── Gift Card Tile Component ─────────────────────────────────────────────────
function GiftCardTile({
  card,
  onSelect,
}: {
  card: GiftCard
  onSelect: (c: GiftCard) => void
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer flex flex-col">
      {/* Card Header Graphic */}
      <div
        className={`bg-gradient-to-br ${card.gradient} p-6 flex items-center justify-center relative overflow-hidden min-h-[140px]`}
        onClick={() => onSelect(card)}
      >
        {/* Background circles */}
        <div className="absolute top-0 right-0 w-28 h-28 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

        {/* Badges */}
        {card.badge && (
          <div className="absolute top-3 left-3 bg-white/90 text-slate-800 text-xs font-black px-2 py-0.5 rounded-full">
            {card.badge}
          </div>
        )}

        {/* Icon */}
        <div className="relative z-10 text-center">
          <span className="text-5xl block mb-2">{card.emoji}</span>
          {card.icon}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <span className={`inline-block text-xs font-bold uppercase tracking-widest mb-1 ${card.textColor}`}>
          {card.occasion}
        </span>
        <h3 className="text-base font-black text-slate-900 mb-2">{card.name}</h3>
        <p className="text-xs text-slate-500 leading-relaxed flex-1 mb-4">
          {card.description}
        </p>

        <div className="border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-400 mb-0.5">Rentang nominal</p>
          <p className="text-sm font-black text-blue-900 mb-3">{card.priceRange}</p>
          <button
            onClick={() => onSelect(card)}
            className={`w-full text-center text-sm font-bold text-emerald-600 hover:text-emerald-700 underline underline-offset-2 flex items-center justify-center gap-1 transition-colors`}
          >
            Lihat Detail
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}
