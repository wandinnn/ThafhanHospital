'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Phone,
  MessageCircle,
  User,
  ChevronDown,
  Search,
  Globe,
  ChevronRight,
  Menu,
  X,
  Activity,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface MegaMenuColumn {
  title: string
  links: string[]
}

interface InfoMenuLink {
  label: string
  href: string
}

interface InfoMenuColumn {
  title: string
  links: InfoMenuLink[]
}

type MegaKey = 'layanan' | 'informasi' | null

interface NavLink {
  label: string
  href: string
  megaKey?: 'layanan' | 'informasi'
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const megaMenuData: MegaMenuColumn[] = [
  {
    title: 'Medical Check Up',
    links: [
      'Semua Paket',
      'Untuk Wanita',
      'Untuk Pria',
      'Untuk Perusahaan',
      'Penawaran Spesial',
      'Skrining Lite',
      'Skrining Kanker',
    ],
  },
  {
    title: '',
    links: [
      'Skrining Pranikah',
      'Skrining Ginjal',
      'Skrining Umum',
      'Skrining Jantung',
      'Skrining Prakerja',
      'Aplikasi Visa',
      'Lainnya',
    ],
  },
  {
    title: 'Diagnostik',
    links: ['Cek Laboratorium', 'Cek Radiologi'],
  },
  {
    title: 'Lainnya',
    links: ['Gift Card', 'Selangkah', 'Terapi Radiasi', 'Telekonsultasi Digital'],
  },
]

const informasiMenuData: InfoMenuColumn[] = [
  {
    title: 'Pusat Pasien',
    links: [
      { label: 'Rumah Sakit Kami', href: '/hospitals' },
      { label: 'Hubungi Kami', href: '/contact' },
    ],
  },
  {
    title: 'Tentang ThafhanHospital',
    links: [
      { label: 'Overview & Profil', href: '/about' },
      { label: 'Karir / Lowongan Kerja', href: '/careers' },
    ],
  },
  {
    title: 'Media & Komunitas',
    links: [
      { label: 'Artikel Kesehatan Terkini', href: '/articles' },
      { label: 'FAQ & Pusat Bantuan', href: '/faq' },
      { label: 'Kata Pasien', href: '/patients-stories' },
    ],
  },
]

const navLinks: NavLink[] = [
  { label: 'Cari Dokter', href: '/find-doctor' },
  { label: 'Layanan Kesehatan', href: '/services', megaKey: 'layanan' },
  { label: 'AI Symptom Checker', href: '/symptom-checker' },
  { label: 'E-Pharmacy', href: '/pharmacy' },
  { label: 'Spesialis', href: '/specialties' },
  { label: 'Fasilitas', href: '/facilities' },
  { label: 'Informasi', href: '#', megaKey: 'informasi' },
]

const WHATSAPP_URL =
  'https://wa.me/6281324825060?text=Halo%20ThafhanHospital,%20saya%20ingin%20berkonsultasi'

// ─── Component ────────────────────────────────────────────────────────────────
export default function Header() {
  const [activeMega, setActiveMega] = useState<MegaKey>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="w-full">
      {/* ─── TopBar Ribbon ─────────────────────────────────────────────── */}
      <div className="h-10 bg-blue-900 flex items-center px-4 lg:px-8">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          {/* Left: Segment anchors */}
          <nav className="hidden md:flex items-center space-x-6">
            {['Pasien & Pengunjung', 'Perusahaan', 'Healthpedia'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs font-light text-white/90 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right: Utility icons */}
          <div className="flex items-center space-x-4 ml-auto">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-white/90 hover:text-white transition-colors"
            >
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle size={11} strokeWidth={2.5} className="text-white" />
              </div>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/90">
              <Phone size={12} strokeWidth={2} />
              <span>Hubungi Kami</span>
              <span className="font-semibold text-white">1-500-911</span>
            </div>

            <button className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-white text-xs font-semibold px-3 py-1 rounded-full transition-colors">
              <User size={12} />
              <span>Masuk/Daftar</span>
            </button>

            <div className="hidden sm:flex items-center gap-1 text-xs text-white/80 hover:text-white cursor-pointer">
              <Globe size={12} />
              <span>ID / EN</span>
              <ChevronDown size={10} />
            </div>
          </div>
        </div>
      </div>

      {/* ─── Main Navigation Toolbar ───────────────────────────────────── */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
                <Activity size={18} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-black text-blue-900 tracking-tight">
                Thafhan<span className="text-teal-500">Hospital</span>
              </span>
            </Link>

            {/* Center Nav Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) =>
                link.megaKey ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setActiveMega(link.megaKey as MegaKey)}
                    onMouseLeave={() => setActiveMega(null)}
                  >
                    <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-900 rounded-lg hover:bg-slate-50 transition-all whitespace-nowrap">
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          activeMega === link.megaKey ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-900 rounded-lg hover:bg-slate-50 transition-all whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right: Search */}
            <div className="hidden lg:flex items-center relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari di ThafhanHospital..."
                className="rounded-full bg-slate-100 border border-slate-200 px-5 py-1.5 pr-10 text-sm w-56 text-slate-700 font-normal focus:border-emerald-400 transition-colors"
              />
              <Search
                size={15}
                className="absolute right-3.5 text-emerald-500"
                strokeWidth={2.5}
              />
            </div>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 text-slate-700 hover:text-blue-900"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ─── Mega Menu: Layanan Kesehatan ──────────────────────────────── */}
        {activeMega === 'layanan' && (
          <div
            className="absolute w-full left-0 bg-white border-t border-slate-100 shadow-2xl rounded-b-3xl z-50 animate-fadeIn"
            onMouseEnter={() => setActiveMega('layanan')}
            onMouseLeave={() => setActiveMega(null)}
          >
            <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-4 gap-8">

              {/* Column 1 & 2: Medical Check Up */}
              <div className="col-span-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                  Medical Check Up
                </h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                  {[...megaMenuData[0].links, ...megaMenuData[1].links].map((link) => (
                    <a
                      key={link}
                      href="/services"
                      className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                    >
                      <ChevronRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500"
                      />
                      {link}
                    </a>
                  ))}
                </div>
              </div>

              {/* Column 3: Diagnostik + Homecare */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                  Diagnostik
                </h3>
                {['Cek Laboratorium', 'Cek Radiologi'].map((link) => (
                  <a
                    key={link}
                    href="/services"
                    className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                  >
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
                    {link}
                  </a>
                ))}

                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mt-6 mb-4 pb-2 border-b border-slate-100">
                  Thafhan Homecare
                </h3>
                <a
                  href="/services"
                  className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                >
                  <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
                  Thafhan Homecare Service Portal
                </a>
              </div>

              {/* Column 4: Lainnya */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                  Lainnya
                </h3>
                {[
                  { label: 'Gift Card', href: '/services/gift-card' },
                  { label: 'Selangkah', href: '#' },
                  { label: 'Terapi Radiasi', href: '#' },
                  { label: 'Telekonsultasi Digital', href: '#' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                  >
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
                    {item.label}
                  </a>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* ─── Mega Menu: Informasi ───────────────────────────────────────── */}
        {activeMega === 'informasi' && (
          <div
            className="absolute w-full left-0 bg-white border-t border-slate-100 shadow-2xl rounded-b-3xl z-50 animate-fadeIn"
            onMouseEnter={() => setActiveMega('informasi')}
            onMouseLeave={() => setActiveMega(null)}
          >
            <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-3 gap-8">
              {informasiMenuData.map((col) => (
                <div key={col.title}>
                  <h3 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-5 pb-2 border-b border-slate-100">
                    {col.title}
                  </h3>
                  <div className="flex flex-col">
                    {col.links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="flex items-center gap-1 py-1.5 text-sm text-slate-500 hover:text-blue-900 hover:pl-1 font-medium transition-all duration-200 group"
                      >
                        <ChevronRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500"
                        />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 py-4 px-4 animate-fadeIn max-h-[70vh] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-3 text-sm font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg transition-all"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 pb-1">
                <input
                  type="text"
                  placeholder="Cari di ThafhanHospital..."
                  className="w-full rounded-full bg-slate-100 border border-slate-200 px-5 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
