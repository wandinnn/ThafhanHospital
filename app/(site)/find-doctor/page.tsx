'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Search,
  MapPin,
  Star,
  Calendar,
  ChevronRight,
  Activity,
  Grid,
  List,
} from 'lucide-react'
import { doctorsData, SPECIALTIES } from '@/data/doctors'
import { HOSPITAL_BRANCHES } from '@/lib/constants'
import { buildAppointmentHref } from '@/lib/booking'
import { primaryConsultRange } from '@/lib/pricing'
import type { Doctor } from '@/types'

type PageTab = 'find-doctor' | 'book-appointment'

const hospitals = ['Semua Rumah Sakit', ...HOSPITAL_BRANCHES]

const specialties = ['Semua Spesialisasi', ...SPECIALTIES]

export default function FindDoctorPage() {
  const [activeTab, setActiveTab] = useState<PageTab>('find-doctor')
  const [selectedHospital, setSelectedHospital] = useState('Semua Rumah Sakit')
  const [selectedSpecialty, setSelectedSpecialty] = useState('Semua Spesialisasi')
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [doctors, setDoctors] = useState<Doctor[]>(doctorsData)
  const resultsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('q')
    if (q) setSelectedDoctor(q)
  }, [])

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const params = new URLSearchParams()
        if (selectedSpecialty !== 'Semua Spesialisasi') {
          params.set('specialty', selectedSpecialty)
        }
        if (selectedHospital !== 'Semua Rumah Sakit') {
          params.set('branch', selectedHospital)
        }
        if (selectedDoctor.trim()) params.set('q', selectedDoctor.trim())

        const res = await fetch(`/api/doctors?${params.toString()}`)
        if (!res.ok) return
        const data = await res.json()
        if (!cancelled && Array.isArray(data.doctors)) {
          setDoctors(data.doctors)
        }
      } catch {
        if (!cancelled) setDoctors(doctorsData)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [selectedHospital, selectedSpecialty, selectedDoctor])

  const filteredDoctors = doctors.filter((doc) => {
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

  const handleFindNow = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center gap-12 py-4">
            <button
              type="button"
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

      <section className="max-w-7xl mx-auto px-4 lg:px-8 my-6">
        <div className="rounded-3xl overflow-hidden shadow-md bg-sky-500 text-white p-6 md:p-8 relative">
          <div className="absolute top-0 right-0 w-56 h-56 bg-sky-400/40 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-40 h-40 bg-sky-600/20 rounded-full translate-y-1/2 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-snug">
                FIND A DOCTOR AT THAFHAN HOSPITAL
              </h2>
              <p className="text-sky-100 text-xs md:text-right">*Jadwal bisa berubah sewaktu-waktu</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
              <select
                value={selectedHospital}
                onChange={(e) => setSelectedHospital(e.target.value)}
                className="w-full bg-white/90 text-slate-800 text-sm font-medium rounded-xl px-4 py-3 border border-white/50 focus:border-teal-400 cursor-pointer appearance-none"
              >
                {hospitals.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>

              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full bg-white/90 text-slate-800 text-sm font-medium rounded-xl px-4 py-3 border border-white/50 focus:border-teal-400 cursor-pointer appearance-none"
              >
                {specialties.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              <div className="relative">
                <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  placeholder="Choose Doctor — ketik nama dokter..."
                  className="w-full bg-white/90 text-slate-800 text-sm rounded-xl pl-10 pr-4 py-3 border border-white/50 focus:border-teal-400 placeholder-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={handleFindNow}
                className="w-full bg-teal-400 hover:bg-teal-500 text-white font-black uppercase tracking-wider text-sm px-6 py-3 rounded-full shadow-md transition-all hover:shadow-lg"
              >
                FIND NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      <section ref={resultsRef} className="max-w-7xl mx-auto px-4 lg:px-8 py-8 scroll-mt-24">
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

          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-900 text-white' : 'text-slate-400 hover:text-slate-700'}`}
            >
              <Grid size={15} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-blue-900 text-white' : 'text-slate-400 hover:text-slate-700'}`}
            >
              <List size={15} />
            </button>
          </div>
        </div>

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
            <h4 className="text-lg font-bold text-slate-700 mb-2">
              {selectedSpecialty !== 'Semua Spesialisasi'
                ? 'Dokter untuk spesialisasi ini belum tersedia'
                : 'Tidak ada hasil ditemukan'}
            </h4>
            <p className="text-sm text-slate-400 max-w-sm mx-auto mb-5">
              {selectedSpecialty !== 'Semua Spesialisasi'
                ? 'Data dokter akan ditambahkan kemudian. Sementara ini Anda bisa memilih Dokter Umum.'
                : 'Coba ubah filter pencarian Anda'}
            </p>
            {selectedSpecialty !== 'Semua Spesialisasi' && (
              <button
                type="button"
                onClick={() => setSelectedSpecialty('Dokter Umum')}
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors"
              >
                Lihat Dokter Umum
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  const consult = primaryConsultRange(doctor.specialty)

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden hover:shadow-hero transition-all duration-300">
      <div className="p-6 flex gap-5">
        <div className="flex-shrink-0">
          <div className={`w-20 h-20 bg-gradient-to-br ${doctor.avatarColor} rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-md relative overflow-hidden`}>
            {doctor.photo ? (
              <Image
                src={doctor.photo}
                alt={doctor.name}
                width={80}
                height={80}
                className="object-cover w-full h-full"
              />
            ) : (
              doctor.initials
            )}
            <div className={`absolute -bottom-1 -right-1 z-10 w-4 h-4 rounded-full border-2 border-white ${doctor.available ? 'bg-emerald-500' : 'bg-slate-300'}`} />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-blue-900 leading-tight">
                {doctor.name}
              </h3>
              {doctor.credentials ? (
                <p className="text-sm text-blue-700 font-semibold">{doctor.credentials}</p>
              ) : null}
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star size={13} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-slate-700">{doctor.rating}</span>
              <span className="text-xs text-slate-400">({doctor.reviewCount})</span>
            </div>
          </div>

          <div className="mt-3 border-t border-slate-100 pt-3 space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Hospital</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <div className="flex items-center gap-1.5">
                <MapPin size={11} className="text-slate-400 flex-shrink-0" />
                <span className="text-xs text-slate-700 font-medium">{doctor.hospital}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Specialties</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <div className="flex items-center gap-1.5">
                <Activity size={11} className="text-slate-400 flex-shrink-0" />
                <span className="text-xs text-slate-700 font-medium">{doctor.specialty}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Pengalaman</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <span className="text-xs text-slate-700 font-medium">{doctor.experience}</span>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xs font-semibold text-slate-400 w-20 flex-shrink-0 pt-0.5">Est. Biaya</span>
              <div className="h-px w-px bg-slate-200 self-stretch" />
              <span className="text-xs text-blue-900 font-bold">{consult.rangeText}</span>
            </div>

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

      <div className="px-6 pb-5 flex gap-3">
        <Link
          href={buildAppointmentHref(doctor)}
          className="flex-1 bg-blue-900 hover:bg-blue-800 text-white text-xs font-black uppercase tracking-wider py-2.5 rounded-full text-center transition-all flex items-center justify-center gap-1.5"
        >
          <Calendar size={13} />
          BOOK NOW
        </Link>
        <Link
          href={`/find-doctor/${doctor.id}`}
          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider py-2.5 rounded-full transition-all flex items-center justify-center gap-1.5"
        >
          <ChevronRight size={13} />
          PROFILE &amp; SCHEDULE
        </Link>
      </div>
    </div>
  )
}
