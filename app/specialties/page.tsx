'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  Search,
  ChevronRight,
  ChevronDown,
  MapPin,
  ZoomIn,
  ZoomOut,
  Activity,
  ArrowRight,
  User,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
type ViewTab = 'nama' | 'organ'
type Gender = 'Laki-laki' | 'Perempuan'

interface Specialty {
  name: string
  letter: string
  slug: string
  description?: string
}

interface OrganNode {
  id: string
  label: string
  x: number   // percentage position on anatomy canvas
  y: number
  specialties: string[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const ALL_SPECIALTIES: Specialty[] = [
  { name: 'Asma dan PPOK', letter: 'A', slug: 'asma-ppok' },
  { name: 'Alergi Imunologi', letter: 'A', slug: 'alergi-imunologi' },
  { name: 'Audiologi', letter: 'A', slug: 'audiologi' },
  { name: 'Bank Darah dan Kedokteran Transfusi', letter: 'B', slug: 'bank-darah' },
  { name: 'Bedah Celah Oral dan Maksilofasial', letter: 'B', slug: 'bedah-oral' },
  { name: 'Bedah Plastik dan Rekonstruksi', letter: 'B', slug: 'bedah-plastik' },
  { name: 'Bedah Saraf', letter: 'B', slug: 'bedah-saraf' },
  { name: 'Bedah Toraks Kardiovaskular', letter: 'B', slug: 'bedah-toraks' },
  { name: 'Dermatologi, Venereologi dan Estetika', letter: 'D', slug: 'dermatologi' },
  { name: 'Diabetes & Endokrin', letter: 'D', slug: 'diabetes-endokrin' },
  { name: 'Fertilitas (IVF)', letter: 'F', slug: 'fertilitas' },
  { name: 'Gastroenterologi & Hepatologi', letter: 'G', slug: 'gastro' },
  { name: 'Geriatri', letter: 'G', slug: 'geriatri' },
  { name: 'Hematologi Onkologi', letter: 'H', slug: 'hematologi' },
  { name: 'Ilmu Kesehatan Anak', letter: 'I', slug: 'kesehatan-anak' },
  { name: 'Infeksi & Tropis', letter: 'I', slug: 'infeksi' },
  { name: 'Jantung & Pembuluh Darah', letter: 'J', slug: 'jantung' },
  { name: 'Kardiologi', letter: 'K', slug: 'kardiologi' },
  { name: 'Kardiologi Pediatrik', letter: 'K', slug: 'kardiologi-pediatrik' },
  { name: 'Katarak dan Bedah Refraksi', letter: 'K', slug: 'katarak' },
  { name: 'Kesehatan Anak Hematologi Onkologi', letter: 'K', slug: 'anak-hematologi' },
  { name: 'Konservasi Gigi Endodontik', letter: 'K', slug: 'konservasi-gigi' },
  { name: 'Laparoskopi & Robotik', letter: 'L', slug: 'laparoskopi' },
  { name: 'Nefrologi (Ginjal)', letter: 'N', slug: 'nefrologi' },
  { name: 'Neurologi', letter: 'N', slug: 'neurologi' },
  { name: 'Onkologi Radiasi', letter: 'O', slug: 'onkologi-radiasi' },
  { name: 'Ortopedi', letter: 'O', slug: 'ortopedi' },
  { name: 'Otolaringologi (THT)', letter: 'O', slug: 'tht' },
  { name: 'Oftalmologi (Mata)', letter: 'O', slug: 'mata' },
  { name: 'Paru-Paru & Pernapasan', letter: 'P', slug: 'paru' },
  { name: 'Penyakit Dalam', letter: 'P', slug: 'penyakit-dalam' },
  { name: 'Radiologi Intervensi', letter: 'R', slug: 'radiologi' },
  { name: 'Reumatologi', letter: 'R', slug: 'reumatologi' },
  { name: 'Spesialis Kandungan', letter: 'S', slug: 'kandungan' },
  { name: 'Transplantasi Organ', letter: 'T', slug: 'transplantasi' },
  { name: 'Urologi', letter: 'U', slug: 'urologi' },
]

const POPULAR_SPECIALTIES = [
  {
    name: 'Dermatologi, Venereologi dan Estetika',
    desc: 'Kulit, estetika, dan penyakit menular seksual',
    slug: 'dermatologi',
  },
  {
    name: 'Kardiologi (Jantung)',
    desc: 'Jantung, pembuluh darah, dan ritme jantung',
    slug: 'kardiologi',
  },
  {
    name: 'Bedah Toraks Kardiovaskular',
    desc: 'Bedah jantung dan toraks canggih',
    slug: 'bedah-toraks',
  },
  {
    name: 'Kardiologi Pediatrik',
    desc: 'Jantung anak dan penyakit jantung bawaan',
    slug: 'kardiologi-pediatrik',
  },
]

const ORGAN_NODES: OrganNode[] = [
  { id: 'otak', label: 'Otak', x: 50, y: 8, specialties: ['Bedah Saraf', 'Neurologi', 'Stroke Center'] },
  { id: 'mata', label: 'Mata', x: 38, y: 16, specialties: ['Oftalmologi (Mata)', 'Katarak dan Bedah Refraksi'] },
  { id: 'wajah', label: 'Wajah', x: 50, y: 20, specialties: ['Dermatologi, Venereologi dan Estetika', 'Bedah Plastik dan Rekonstruksi'] },
  { id: 'kepala', label: 'Kepala', x: 62, y: 11, specialties: ['Bedah Saraf', 'Neurologi', 'Otolaringologi (THT)'] },
  { id: 'telinga', label: 'Telinga', x: 70, y: 18, specialties: ['Otolaringologi (THT)', 'Audiologi'] },
  { id: 'mulut', label: 'Mulut', x: 50, y: 28, specialties: ['Bedah Celah Oral dan Maksilofasial', 'Konservasi Gigi Endodontik'] },
  { id: 'leher', label: 'Leher', x: 50, y: 35, specialties: ['Bedah Toraks Kardiovaskular', 'Tiroid & Endokrin'] },
  { id: 'dada', label: 'Dada', x: 50, y: 50, specialties: ['Kardiologi', 'Jantung & Pembuluh Darah', 'Bedah Toraks Kardiovaskular', 'Paru-Paru & Pernapasan'] },
  { id: 'kelamin', label: 'Kelamin', x: 50, y: 72, specialties: ['Urologi', 'Spesialis Kandungan', 'Fertilitas (IVF)'] },
]

const BODY_GROUPS = ['Darah', 'Tulang, Otot, Dan Sendi', 'Kepala', 'Otak', 'Mata', 'Telinga', 'Wajah', 'Mulut', 'Leher', 'Dada', 'Kelamin']

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUV'.split('')

// ─── Main Component ────────────────────────────────────────────────────────
export default function SpecialtiesPage() {
  const [activeView, setActiveView] = useState<ViewTab>('nama')
  const [activeLetter, setActiveLetter] = useState('A')
  const [searchSpec, setSearchSpec] = useState('')
  const [selectedHospital, setSelectedHospital] = useState('')
  const [expandedSpec, setExpandedSpec] = useState<string | null>(null)
  const [activeOrgan, setActiveOrgan] = useState<string>('kepala')
  const [activeBodyGroup, setActiveBodyGroup] = useState('Kepala')
  const [genderFilter, setGenderFilter] = useState<Gender>('Laki-laki')
  const [zoomLevel, setZoomLevel] = useState(100)

  const filteredSpecialties = ALL_SPECIALTIES.filter((s) => {
    const matchLetter = s.letter === activeLetter
    const matchSearch = !searchSpec || s.name.toLowerCase().includes(searchSpec.toLowerCase())
    return matchLetter && matchSearch
  })

  const activeOrganNode = ORGAN_NODES.find((o) => o.id === activeOrgan)

  const handleOrganClick = (organId: string, groupLabel: string) => {
    setActiveOrgan(organId)
    setActiveBodyGroup(groupLabel)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* ─── Page Header ──────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
          <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
            <Link href="/" className="hover:text-blue-900">Beranda</Link>
            <ChevronRight size={12} />
            <span className="text-slate-700 font-medium">Spesialisasi</span>
          </p>
          <h1 className="text-3xl font-black text-slate-900">Spesialisasi Kami</h1>
          <p className="text-sm text-slate-500 mt-1">
            {ALL_SPECIALTIES.length}+ spesialisasi medis tersedia di seluruh cabang ThafhanHospital
          </p>

          {/* ─── View Switcher ─────────────────────────────────────── */}
          <div className="flex gap-6 mt-6 border-b border-slate-200">
            {([
              { key: 'nama', label: 'Berdasarkan Nama' },
              { key: 'organ', label: 'Berdasarkan Organ' },
            ] as { key: ViewTab; label: string }[]).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveView(tab.key)}
                className={`pb-3 text-sm font-semibold border-b-2 transition-all -mb-px ${
                  activeView === tab.key
                    ? 'border-blue-900 text-blue-900 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10">

        {/* ══════════════════════════════════════════════════════════════
            VIEW A: BERDASARKAN NAMA
        ══════════════════════════════════════════════════════════════ */}
        {activeView === 'nama' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Left Sidebar: Paling Populer */}
            <aside className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 sticky top-28">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">
                  Paling Populer
                </h3>
                <div className="space-y-3">
                  {POPULAR_SPECIALTIES.map((s) => (
                    <div
                      key={s.slug}
                      className="p-3 rounded-xl hover:bg-blue-50 cursor-pointer group transition-all border border-transparent hover:border-blue-100"
                    >
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-200 transition-colors">
                        <Activity size={14} className="text-blue-900" />
                      </div>
                      <p className="text-xs font-bold text-slate-800 leading-snug mb-1">{s.name}</p>
                      <p className="text-xs text-slate-500 mb-2">{s.desc}</p>
                      <a href="#" className="text-xs font-semibold text-emerald-600 flex items-center gap-1 hover:text-emerald-700">
                        Lebih Lanjut <ArrowRight size={11} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right: Main Directory */}
            <div className="lg:col-span-3">

              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <select
                  value={selectedHospital}
                  onChange={(e) => setSelectedHospital(e.target.value)}
                  className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:border-blue-900 transition-colors"
                >
                  <option value="">Pilih Rumah Sakit</option>
                  <option>Thafhan Hospital Jakarta Selatan</option>
                  <option>Thafhan Hospital Tangerang</option>
                  <option>Thafhan Hospital Surabaya</option>
                  <option>Thafhan Hospital Bandung</option>
                </select>
                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchSpec}
                    onChange={(e) => { setSearchSpec(e.target.value); setActiveLetter('') }}
                    placeholder="Cari Spesialisasi/Subspesialisasi..."
                    className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:border-blue-900 transition-colors"
                  />
                </div>
              </div>

              {/* Alphabetical Index */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {LETTERS.map((l) => {
                  const hasItems = ALL_SPECIALTIES.some((s) => s.letter === l)
                  return (
                    <button
                      key={l}
                      disabled={!hasItems}
                      onClick={() => { setActiveLetter(l); setSearchSpec('') }}
                      className={`w-8 h-8 rounded-full text-xs font-black transition-all ${
                        activeLetter === l && !searchSpec
                          ? 'bg-blue-900 text-white shadow-md'
                          : hasItems
                          ? 'bg-white border border-slate-200 text-slate-600 hover:border-blue-900 hover:text-blue-900'
                          : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                      }`}
                    >
                      {l}
                    </button>
                  )
                })}
              </div>

              {/* Results Count */}
              <p className="text-xs text-slate-400 mb-4">
                Menampilkan <span className="font-bold text-slate-700">{filteredSpecialties.length}</span> spesialisasi
                {activeLetter && !searchSpec && ` dengan awalan huruf "${activeLetter}"`}
                {searchSpec && ` untuk "${searchSpec}"`}
              </p>

              {/* Accordion Results */}
              <div className="space-y-2">
                {filteredSpecialties.length > 0 ? filteredSpecialties.map((spec) => (
                  <div
                    key={spec.slug}
                    className="bg-white rounded-xl border border-slate-100 overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedSpec(expandedSpec === spec.slug ? null : spec.slug)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Activity size={14} className="text-blue-900" />
                        </div>
                        <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-900 transition-colors">
                          {spec.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                          Tersedia
                        </span>
                        <ChevronDown
                          size={15}
                          className={`text-slate-400 transition-transform ${expandedSpec === spec.slug ? 'rotate-180' : ''}`}
                        />
                      </div>
                    </button>

                    {expandedSpec === spec.slug && (
                      <div className="px-5 pb-5 border-t border-slate-100 pt-4 animate-fadeIn">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                              Tentang Spesialisasi
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              Layanan spesialisasi {spec.name} tersedia di berbagai cabang ThafhanHospital
                              dengan dokter spesialis berpengalaman dan peralatan medis canggih.
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                              Aksi Cepat
                            </p>
                            <div className="flex flex-col gap-2">
                              <Link
                                href="/find-doctor"
                                className="flex items-center gap-2 text-xs font-semibold text-blue-900 hover:text-blue-700 transition-colors"
                              >
                                <User size={12} />
                                Cari Dokter {spec.name}
                              </Link>
                              <Link
                                href="/appointments/new"
                                className="flex items-center gap-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
                              >
                                <ArrowRight size={12} />
                                Buat Janji Temu
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )) : (
                  <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
                    <Search size={28} className="text-slate-300 mx-auto mb-2" />
                    <p className="text-slate-500 text-sm font-semibold">
                      Tidak ada spesialisasi ditemukan
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            VIEW B: BERDASARKAN ORGAN (Anatomy Map)
        ══════════════════════════════════════════════════════════════ */}
        {activeView === 'organ' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left: Anatomy Canvas */}
            <div className="lg:col-span-5">
              <div
                className="bg-slate-900 rounded-3xl overflow-hidden relative shadow-2xl"
                style={{ minHeight: '520px' }}
              >
                {/* Header */}
                <div className="bg-slate-800 px-5 py-3 flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">
                    Peta Anatomi Tubuh
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setZoomLevel(Math.max(80, zoomLevel - 10))}
                      className="w-7 h-7 bg-slate-700 rounded-lg flex items-center justify-center text-slate-300 hover:bg-slate-600 transition-colors"
                    >
                      <ZoomOut size={13} />
                    </button>
                    <span className="text-xs text-slate-400 font-mono w-10 text-center">{zoomLevel}%</span>
                    <button
                      onClick={() => setZoomLevel(Math.min(150, zoomLevel + 10))}
                      className="w-7 h-7 bg-slate-700 rounded-lg flex items-center justify-center text-slate-300 hover:bg-slate-600 transition-colors"
                    >
                      <ZoomIn size={13} />
                    </button>
                  </div>
                </div>

                {/* Anatomy SVG Canvas */}
                <div
                  className="relative mx-auto"
                  style={{
                    width: '100%',
                    paddingBottom: '120%',
                    transform: `scale(${zoomLevel / 100})`,
                    transformOrigin: 'top center',
                    transition: 'transform 0.3s ease',
                  }}
                >
                  {/* Human body outline SVG */}
                  <svg
                    viewBox="0 0 200 360"
                    className="absolute inset-0 w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Body silhouette */}
                    {/* Head */}
                    <ellipse cx="100" cy="42" rx="28" ry="34" fill="none" stroke="#334155" strokeWidth="1.5" />
                    {/* Neck */}
                    <rect x="89" y="74" width="22" height="22" rx="4" fill="none" stroke="#334155" strokeWidth="1.5" />
                    {/* Shoulders */}
                    <path d="M 67 96 Q 40 100 36 130 L 36 200" fill="none" stroke="#334155" strokeWidth="1.5" />
                    <path d="M 133 96 Q 160 100 164 130 L 164 200" fill="none" stroke="#334155" strokeWidth="1.5" />
                    {/* Torso */}
                    <path d="M 67 96 L 67 220 Q 100 230 133 220 L 133 96" fill="none" stroke="#334155" strokeWidth="1.5" />
                    {/* Arms */}
                    <path d="M 36 130 Q 28 170 32 200 Q 34 210 40 215" fill="none" stroke="#334155" strokeWidth="1.5" />
                    <path d="M 164 130 Q 172 170 168 200 Q 166 210 160 215" fill="none" stroke="#334155" strokeWidth="1.5" />
                    {/* Legs */}
                    <path d="M 80 220 L 75 300 Q 73 320 78 340" fill="none" stroke="#334155" strokeWidth="1.5" />
                    <path d="M 120 220 L 125 300 Q 127 320 122 340" fill="none" stroke="#334155" strokeWidth="1.5" />
                    {/* Middle leg separator */}
                    <path d="M 95 220 L 100 270" fill="none" stroke="#334155" strokeWidth="1" />

                    {/* Face features */}
                    <circle cx="90" cy="38" r="4" fill="none" stroke="#475569" strokeWidth="1" />
                    <circle cx="110" cy="38" r="4" fill="none" stroke="#475569" strokeWidth="1" />
                    <path d="M 92 52 Q 100 58 108 52" fill="none" stroke="#475569" strokeWidth="1" />

                    {/* Rib cage */}
                    <ellipse cx="100" cy="145" rx="26" ry="32" fill="none" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,3" />
                    {/* Heart indicator */}
                    <text x="90" y="140" fontSize="14" fill="#ef4444" opacity="0.6">♥</text>

                    {/* Hotspot overlays */}
                    {ORGAN_NODES.map((node) => {
                      const isActive = activeOrgan === node.id
                      const cx = (node.x / 100) * 200
                      const cy = (node.y / 100) * 360

                      return (
                        <g key={node.id} onClick={() => handleOrganClick(node.id, node.label)} style={{ cursor: 'pointer' }}>
                          {/* Pulse ring for active */}
                          {isActive && (
                            <circle cx={cx} cy={cy} r="14" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.5">
                              <animate attributeName="r" from="10" to="20" dur="1.5s" repeatCount="indefinite" />
                              <animate attributeName="opacity" from="0.6" to="0" dur="1.5s" repeatCount="indefinite" />
                            </circle>
                          )}
                          {/* Dot */}
                          <circle
                            cx={cx}
                            cy={cy}
                            r="7"
                            fill={isActive ? '#10b981' : '#1e3a8a'}
                            stroke="white"
                            strokeWidth="1.5"
                          />
                          {/* Label */}
                          <text
                            x={cx + 10}
                            y={cy + 4}
                            fontSize="7"
                            fill={isActive ? '#10b981' : '#94a3b8'}
                            fontWeight={isActive ? 'bold' : 'normal'}
                          >
                            {node.label}
                          </text>
                          {/* Connector line */}
                          <line
                            x1={cx}
                            y1={cy}
                            x2={cx + 8}
                            y2={cy}
                            stroke={isActive ? '#10b981' : '#334155'}
                            strokeWidth="0.8"
                          />
                        </g>
                      )
                    })}
                  </svg>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                    Aktif
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <div className="w-3 h-3 bg-blue-900 rounded-full" />
                    Tersedia
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Specialty Accordion */}
            <div className="lg:col-span-7">

              {/* Gender Filter */}
              <div className="mb-5">
                <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">
                  Jenis Kelamin
                </p>
                <div className="flex gap-3">
                  {(['Laki-laki', 'Perempuan'] as Gender[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGenderFilter(g)}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-full border-2 text-sm font-semibold transition-all ${
                        genderFilter === g
                          ? 'border-emerald-500 text-emerald-700 bg-emerald-50'
                          : 'border-slate-200 text-slate-600 hover:border-emerald-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        genderFilter === g ? 'border-emerald-500' : 'border-slate-300'
                      }`}>
                        {genderFilter === g && <div className="w-2 h-2 bg-emerald-500 rounded-full" />}
                      </div>
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Body Group Selector */}
              <div className="mb-6">
                <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">
                  Bagian Tubuh
                </p>
                <div className="flex flex-wrap gap-2">
                  {BODY_GROUPS.map((group) => {
                    const linkedOrgan = ORGAN_NODES.find((o) => o.label === group)
                    const isActive = activeBodyGroup === group
                    return (
                      <button
                        key={group}
                        onClick={() => {
                          setActiveBodyGroup(group)
                          if (linkedOrgan) setActiveOrgan(linkedOrgan.id)
                        }}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                          isActive
                            ? 'bg-blue-900 text-white border-blue-900 shadow-md'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-blue-900 hover:text-blue-900'
                        }`}
                      >
                        {group}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Active organ label */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <h3 className="text-sm font-black text-slate-900">
                  Spesialisasi untuk: <span className="text-blue-900">{activeBodyGroup}</span>
                </h3>
              </div>

              {/* Specialty Accordion Results */}
              <div className="space-y-2">
                {(activeOrganNode?.specialties ?? ['Bedah Saraf', 'Neurologi', 'Otolaringologi (THT)']).map((spec) => (
                  <div
                    key={spec}
                    className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => setExpandedSpec(expandedSpec === spec ? null : spec)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Activity size={14} className="text-emerald-600" />
                        </div>
                        <span className="text-sm font-bold text-slate-800 group-hover:text-blue-900 transition-colors">
                          {spec}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="hidden sm:block text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                          Tersedia
                        </span>
                        <ArrowRight
                          size={15}
                          className="text-emerald-500 group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </button>

                    {expandedSpec === spec && (
                      <div className="px-5 pb-5 border-t border-slate-100 pt-4 animate-fadeIn">
                        <p className="text-xs text-slate-600 leading-relaxed mb-3">
                          Layanan <strong>{spec}</strong> di ThafhanHospital ditangani oleh dokter
                          spesialis berpengalaman dengan teknologi medis terkini dan standar internasional.
                        </p>
                        <div className="flex gap-2">
                          <Link
                            href="/find-doctor"
                            className="flex items-center gap-1.5 bg-blue-900 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-blue-800 transition-all"
                          >
                            <User size={12} />
                            Cari Dokter
                          </Link>
                          <Link
                            href="/appointments/new"
                            className="flex items-center gap-1.5 border border-emerald-500 text-emerald-600 text-xs font-bold px-4 py-2 rounded-full hover:bg-emerald-50 transition-all"
                          >
                            <ArrowRight size={12} />
                            Buat Janji
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
