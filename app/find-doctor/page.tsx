'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  Search,
  MapPin,
  Star,
  Calendar,
  ChevronRight,
  Activity,
  Stethoscope,
  Filter,
  Grid,
  List,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
type PageTab = 'find-doctor' | 'book-appointment'

interface Doctor {
  id: number
  name: string
  credentials: string
  specialty: string
  hospital: string
  rating: number
  reviewCount: number
  experience: string
  schedule: string[]
  available: boolean
  avatarColor: string
  initials: string
}

// ─── Mock Doctor Data ─────────────────────────────────────────────────────────
const doctorsData: Doctor[] = [
  {
    id: 1,
    name: 'dr. Putri Dea Karimah',
    credentials: 'B.Med.Sc, Sp.OG',
    specialty: 'Kandungan dan Kebidanan',
    hospital: 'Thafhan Hospital Jakarta Selatan',
    rating: 4.9,
    reviewCount: 312,
    experience: '14 Tahun',
    schedule: ['Senin', 'Rabu', 'Jumat'],
    available: true,
    avatarColor: 'from-pink-400 to-rose-500',
    initials: 'PD',
  },
  {
    id: 2,
    name: 'dr. Starifulkani Arif',
    credentials: 'Sp.OT (K) Spine',
    specialty: 'Ortopedi (Tulang dan Traumatologi)',
    hospital: 'Thafhan Hospital Tangerang',
    rating: 4.8,
    reviewCount: 278,
    experience: '20 Tahun',
    schedule: ['Selasa', 'Kamis', 'Sabtu'],
    available: true,
    avatarColor: 'from-blue-400 to-blue-600',
    initials: 'SA',
  },
  {
    id: 3,
    name: 'Prof. Dr. dr. Endang Susalit',
    credentials: 'SpPD-KGH',
    specialty: 'Penyakit Dalam — Konsultan Ginjal & Hipertensi',
    hospital: 'Thafhan Hospital Surabaya',
    rating: 5.0,
    reviewCount: 420,
    experience: '30 Tahun',
    schedule: ['Senin', 'Kamis'],
    available: false,
    avatarColor: 'from-teal-400 to-teal-600',
    initials: 'ES',
  },
  {
    id: 4,
    name: 'dr. Bambang Harsono',
    credentials: 'Sp.JP (K)',
    specialty: 'Kardiologi (Jantung & Pembuluh Darah)',
    hospital: 'Thafhan Hospital Bekasi',
    rating: 4.7,
    reviewCount: 195,
    experience: '18 Tahun',
    schedule: ['Senin', 'Selasa', 'Rabu'],
    available: true,
    avatarColor: 'from-red-400 to-red-600',
    initials: 'BH',
  },
  {
    id: 5,
    name: 'dr. Rani Kusumawati',
    credentials: 'Sp.A (K)',
    specialty: 'Ilmu Kesehatan Anak',
    hospital: 'Thafhan Hospital Bandung',
    rating: 4.9,
    reviewCount: 356,
    experience: '12 Tahun',
    schedule: ['Selasa', 'Kamis', 'Sabtu', 'Minggu'],
    available: true,
    avatarColor: 'from-yellow-400 to-orange-500',
    initials: 'RK',
  },
  {
    id: 6,
    name: 'dr. Ahmad Fauzi',
    credentials: 'Sp.N, FINS',
    specialty: 'Neurologi (Saraf)',
    hospital: 'Thafhan Hospital Jakarta Utara',
    rating: 4.6,
    reviewCount: 144,
    experience: '16 Tahun',
    schedule: ['Rabu', 'Jumat'],
    available: false,
    avatarColor: 'from-purple-400 to-purple-600',
    initials: 'AF',
  },
]

const hospitals = [
  'Semua Rumah Sakit',
  'Thafhan Hospital Jakarta Selatan',
  'Thafhan Hospital Tangerang',
  'Thafhan Hospital Surabaya',
  'Thafhan Hospital Bekasi',
  'Thafhan Hospital Bandung',
]

const specialties = [
  'Semua Spesialisasi',
  'Kandungan dan Kebidanan',
  'Ortopedi',
  'Kardiologi',
  'Penyakit Dalam',
  'Neurologi',
  'Ilmu Kesehatan Anak',
  'Onkologi',
]

// ─── Main Component ────────────────────────────────────────────────────────
export default function FindDoctorPage() {
  const [activeTab, setActiveTab] = useState<PageTab>('find-doctor')
  const [selectedHospital, setSelectedHospital] = useState('Semua Rumah Sakit')
  const [selectedSpecialty, setSelectedSpecialty] = useState('Semua Spesialisasi')
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Filter logic
  const filteredDoctors = doctorsData.filter((doc) => {
    const matchHospital =
      selectedHospital === 'Semua Rumah Sakit' || doc.hospital === selectedHospital
    const matchSpecialty =
      selectedSpecialty === 'Semua Spesialisasi' ||
      doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase())
    const matchName =
      !selectedDoctor ||
      doc.name.toLowerCase().includes(selectedDoctor.toLowerCase())
    return matchHospital && matchSpecialty && matchName
  })

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* ─── Page Tab Navigation ─────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center gap-12 py-4">
            <button
              onClick={() => setActiveTab('find-doctor')}
              className={`text-sm font-semibold pb-3 border-b-2 transition-all ${
                activeTab === 'find-doctor'
                  ? 'text-blue-900 border-blue-900'
                  : 'text-slate-400 border-transparent hover:text-slate-700'
              }`}
            >
              Find a Doctor
            </button>
            <Link
              href="/appointments/new"
              onClick={() => setActiveTab('book-appointment')}
              className={`text-sm font-semibold pb-3 border-b-2 transition-all ${
                activeTab === 'book-appointment'
                  ? 'text-blue-900 border-blue-900'
                  : 'text-slate-400 border-transparent hover:text-slate-700'
              }`}
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Filter Banner ───────────────────────────────────────────────── */}
      <section className="mx-4 my-6 rounded-3xl overflow-hidden shadow-md">
        <div className="bg-sky-500 text-white p-8 md:p-12 relative">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-sky-400/40 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-sky-600/20 rounded-full translate-y-1/2 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            {/* Left: Illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Stylized flat illustration as CSS art */}
                <div className="w-48 h-48 bg-sky-400/40 rounded-full flex items-center justify-center">
                  <div className="relative">
                    {/* Doctor figure */}
                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                      <Stethoscope size={36} className="text-sky-500" strokeWidth={1.5} />
                    </div>
                    {/* Mother & child indicators */}
                    <div className="absolute -bottom-4 -right-4 w-10 h-10 bg-pink-100 rounded-full border-2 border-white flex items-center justify-center text-lg">
                      👶
                    </div>
                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-green-100 rounded-full border-2 border-white flex items-center justify-center text-lg">
                      👩
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white rounded-xl px-3 py-1.5 shadow-md">
                  <p className="text-xs font-bold text-sky-700">Pediatric Care</p>
                </div>
              </div>
            </div>

            {/* Right: Filter Controls */}
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-6 leading-snug">
                FIND A DOCTOR AT<br />THAFHAN HOSPITAL
              </h2>

              {/* Top row: Hospital & Specialty */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <select
                  value={selectedHospital}
                  onChange={(e) => setSelectedHospital(e.target.value)}
                  className="bg-white/90 text-slate-800 text-sm font-medium rounded-xl px-4 py-3 border border-white/50 focus:border-teal-400 cursor-pointer appearance-none"
                >
                  {hospitals.map((h) => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>

                <select
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="bg-white/90 text-slate-800 text-sm font-medium rounded-xl px-4 py-3 border border-white/50 focus:border-teal-400 cursor-pointer appearance-none"
                >
                  {specialties.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Bottom row: Doctor name search */}
              <div className="relative mb-5">
                <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  placeholder="Choose Doctor — ketik nama dokter..."
                  className="w-full bg-white/90 text-slate-800 text-sm rounded-xl pl-10 pr-4 py-3 border border-white/50 focus:border-teal-400 placeholder-slate-400"
                />
              </div>

              {/* FIND NOW Button */}
              <div className="text-center">
                <button className="bg-teal-400 hover:bg-teal-500 text-white font-black uppercase tracking-wider text-sm px-12 py-4 rounded-full shadow-md transition-all hover:shadow-lg hover:scale-105">
                  FIND NOW
                </button>
                <p className="text-sky-100 text-xs mt-3">*Jadwal bisa berubah sewaktu-waktu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Results Section ─────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-black text-slate-900">
              {filteredDoctors.length} Dokter Ditemukan
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {selectedSpecialty !== 'Semua Spesialisasi' ? selectedSpecialty : 'Semua Spesialisasi'} •{' '}
              {selectedHospital !== 'Semua Rumah Sakit' ? selectedHospital : 'Semua Cabang'}
            </p>
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-900 text-white' : 'text-slate-400 hover:text-slate-700'}`}
            >
              <Grid size={15} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-blue-900 text-white' : 'text-slate-400 hover:text-slate-700'}`}
            >
              <List size={15} />
            </button>
          </div>
        </div>

        {/* Doctor Cards Grid */}
        {filteredDoctors.length > 0 ? (
          <div className={`grid gap-5 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-slate-400" />
            </div>
            <h4 className="text-lg font-bold text-slate-700 mb-2">Tidak ada hasil ditemukan</h4>
            <p className="text-sm text-slate-400">Coba ubah filter pencarian Anda</p>
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}

// ─── Doctor Card Sub-Component ────────────────────────────────────────────────
function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden hover:shadow-hero transition-all duration-300">
      <div className="p-6 flex gap-5">

        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className={`w-20 h-20 bg-gradient-to-br ${doctor.avatarColor} rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-md relative`}>
            {doctor.initials}
            {/* Available indicator */}
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${doctor.available ? 'bg-emerald-500' : 'bg-slate-300'}`} />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-blue-900 leading-tight">
                {doctor.name},
              </h3>
              <p className="text-sm text-blue-700 font-semibold">{doctor.credentials}</p>
            </div>
            {/* Rating */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star size={13} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-slate-700">{doctor.rating}</span>
              <span className="text-xs text-slate-400">({doctor.reviewCount})</span>
            </div>
          </div>

          {/* Meta Table */}
          <div className="mt-3 border-t border-slate-100 pt-3 space-y-2">
            {/* Hospital */}
            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Hospital</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <div className="flex items-center gap-1.5">
                <MapPin size={11} className="text-slate-400 flex-shrink-0" />
                <span className="text-xs text-slate-700 font-medium">{doctor.hospital}</span>
              </div>
            </div>

            {/* Specialty */}
            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Specialties</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <div className="flex items-center gap-1.5">
                <Activity size={11} className="text-slate-400 flex-shrink-0" />
                <span className="text-xs text-slate-700 font-medium">{doctor.specialty}</span>
              </div>
            </div>

            {/* Experience */}
            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Pengalaman</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <span className="text-xs text-slate-700 font-medium">{doctor.experience}</span>
            </div>

            {/* Schedule */}
            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Jadwal</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <div className="flex flex-wrap gap-1">
                {doctor.schedule.map((day) => (
                  <span key={day} className="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-md">
                    {day}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 pb-5 flex gap-3">
        <Link
          href="/appointments/new"
          className="flex-1 bg-blue-900 hover:bg-blue-800 text-white text-xs font-black uppercase tracking-wider py-2.5 rounded-full text-center transition-all flex items-center justify-center gap-1.5"
        >
          <Calendar size={13} />
          BOOK NOW
        </Link>
        <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider py-2.5 rounded-full transition-all flex items-center justify-center gap-1.5">
          <ChevronRight size={13} />
          PROFILE &amp; SCHEDULE
        </button>
      </div>
    </div>
  )
}
