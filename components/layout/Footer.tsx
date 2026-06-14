'use client'

import {
  MessageCircle,
  Phone,
  Instagram,
  Facebook,
  Youtube,
  Activity,
  ArrowRight,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface FooterColumn {
  title: string
  links: string[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const footerColumns: FooterColumn[] = [
  {
    title: 'Tentang Kami',
    links: ['Overview', 'History', 'Pencapaian', 'Hubungan Investor', 'Program CSR'],
  },
  {
    title: 'Untuk Pasien',
    links: ['Pusat Unggulan', 'Telekonsultasi', 'FAQ Pusat Bantuan'],
  },
  {
    title: 'Untuk Perusahaan',
    links: ['Laporan Keuangan', 'Laporan Tahunan', 'Corporate Governance Structure'],
  },
  {
    title: 'Untuk Profesional',
    links: ['Pusat Pelatihan Medis', 'Pusat Unggulan Klinis', 'Karir Lowongan Aktif'],
  },
]

const partnerLogos = [
  'Thafhan Medical Research Center',
  'Thafhan Education Group',
  'Thafhan Wellness Foundation',
  'Thafhan Global Partners',
]

const WHATSAPP_URL =
  'https://wa.me/6281324825060?text=Halo%20ThafhanHospital,%20saya%20ingin%20berkonsultasi'

// ─── Component ────────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <>
      {/* ─── Partner / Affiliation Strip ───────────────────────────────── */}
      <div className="bg-white border-y border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
            Afiliasi & Jaringan Korporasi
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {partnerLogos.map((logo) => (
              <div key={logo} className="flex items-center gap-2 opacity-40 hover:opacity-70 transition-opacity cursor-pointer">
                <div className="w-8 h-8 bg-slate-800 rounded-md flex items-center justify-center">
                  <Activity size={16} className="text-white" />
                </div>
                <span className="text-sm font-bold text-slate-800 tracking-tight">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Main Footer Shell ─────────────────────────────────────────── */}
      <footer className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
                  <Activity size={20} className="text-white" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-black tracking-tight">
                  Thafhan<span className="text-teal-400">Hospital</span>
                </span>
              </div>
              <p className="text-xs text-blue-200 leading-relaxed mb-4">
                Rumah Sakit bertaraf Internasional dengan komitmen pelayanan kesehatan terbaik di Indonesia.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-blue-200">
                <Phone size={12} />
                <span>Hotline: <strong className="text-white">1-500-911</strong></span>
              </div>
            </div>

            {/* Navigation Columns */}
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-1 group"
                      >
                        <ArrowRight
                          size={11}
                          className="opacity-0 group-hover:opacity-100 transition-all -ml-3 group-hover:ml-0"
                        />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Social Column */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5">
                Ayo Terhubung dengan Kami
              </h4>
              <div className="flex flex-col space-y-3">
                {/* WhatsApp */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-blue-200 hover:text-white transition-colors"
                >
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={15} className="text-white" />
                  </div>
                  WhatsApp
                </a>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/naufalthfn/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-blue-200 hover:text-white transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Instagram size={15} className="text-white" />
                  </div>
                  Instagram
                </a>
                {/* Facebook */}
                <a
                  href="#"
                  className="flex items-center gap-3 text-sm text-blue-200 hover:text-white transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Facebook size={15} className="text-white" />
                  </div>
                  Facebook
                </a>
                {/* YouTube */}
                <a
                  href="#"
                  className="flex items-center gap-3 text-sm text-blue-200 hover:text-white transition-colors"
                >
                  <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Youtube size={15} className="text-white" />
                  </div>
                  YouTube
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* ─── Legal Bottom Bar ─────────────────────────────────────────── */}
        <div className="bg-blue-950 py-5 px-4 lg:px-10 text-xs flex flex-col md:flex-row justify-between items-center text-slate-300 gap-3">
          <span>© Copyright 2026, PT Thafhan Hospital International Tbk. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Syarat dan Ketentuan</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </footer>

      {/* ─── Floating Chat Button ──────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="bg-blue-950 text-white rounded-xl shadow-2xl border border-blue-800 flex items-center px-4 py-3 gap-2 cursor-pointer transition-transform hover:scale-105 hover:bg-blue-900"
        >
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <MessageCircle size={13} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold">Let&apos;s Chat!</span>
        </a>
      </div>
    </>
  )
}
