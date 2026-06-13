'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  Stethoscope,
  User,
  CheckCircle,
  ArrowRight,
  Activity,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface AppointmentForm {
  location: string
  specialty: string
  doctor: string
  date: Date | null
  timeSlot: string
}

// ─── Constants / Mock Data ────────────────────────────────────────────────────
const LOCATIONS = [
  '',
  'Thafhan Hospital Jakarta Selatan',
  'Thafhan Hospital Jakarta Utara',
  'Thafhan Hospital Tangerang',
  'Thafhan Hospital Bekasi',
  'Thafhan Hospital Bandung',
  'Thafhan Hospital Surabaya',
  'Thafhan Hospital Medan',
]

const SPECIALTIES = [
  '',
  'Kandungan dan Kebidanan',
  'Ortopedi (Tulang dan Traumatologi)',
  'Kardiologi',
  'Penyakit Dalam',
  'Neurologi',
  'Ilmu Kesehatan Anak',
  'Onkologi',
  'Dermatologi',
  'Mata (Oftalmologi)',
  'THT (Telinga Hidung Tenggorok)',
]

const DOCTORS: Record<string, string[]> = {
  'Kandungan dan Kebidanan': [
    'dr. Putri Dea Karimah, B.Med.Sc, Sp.OG',
    'dr. Siti Rahmawati, Sp.OG (K)',
  ],
  'Ortopedi (Tulang dan Traumatologi)': [
    'dr. Starifulkani Arif, Sp.OT (K) Spine',
    'dr. Hendri Kusuma, Sp.OT',
  ],
  Kardiologi: [
    'dr. Bambang Harsono, Sp.JP (K)',
    'dr. Lina Marlina, Sp.JP',
  ],
  'Penyakit Dalam': [
    'Prof. Dr. dr. Endang Susalit, SpPD-KGH',
    'dr. Budi Santoso, Sp.PD',
  ],
  Neurologi: ['dr. Ahmad Fauzi, Sp.N, FINS'],
  'Ilmu Kesehatan Anak': ['dr. Rani Kusumawati, Sp.A (K)'],
}

const TIME_SLOTS = [
  '08:00 - 09:00',
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '13:00 - 14:00',
  '14:00 - 15:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
]

// Days of week labels
const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const MONTH_LABELS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

// ─── Mini Calendar Component ──────────────────────────────────────────────────
function MiniCalendar({
  value,
  onChange,
}: {
  value: Date | null
  onChange: (d: Date) => void
}) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  const isSelected = (day: number) =>
    value &&
    value.getFullYear() === viewYear &&
    value.getMonth() === viewMonth &&
    value.getDate() === day

  const isToday = (day: number) =>
    today.getFullYear() === viewYear &&
    today.getMonth() === viewMonth &&
    today.getDate() === day

  const isPast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day)
    d.setHours(0, 0, 0, 0)
    const t = new Date()
    t.setHours(0, 0, 0, 0)
    return d < t
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 w-full">
      {/* Month / Year Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={prevMonth}
          className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
        >
          <ChevronLeft size={14} />
        </button>
        <span className="text-sm font-bold text-slate-800">
          {MONTH_LABELS[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
        >
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-2">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {/* Empty cells for first week offset */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Day cells */}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const past = isPast(day)
          const selected = isSelected(day)
          const todayMark = isToday(day)

          return (
            <button
              key={day}
              type="button"
              disabled={past}
              onClick={() => onChange(new Date(viewYear, viewMonth, day))}
              className={`w-full aspect-square rounded-lg text-xs font-semibold transition-all flex items-center justify-center ${
                selected
                  ? 'bg-blue-900 text-white shadow-md'
                  : todayMark
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                  : past
                  ? 'text-slate-200 cursor-not-allowed'
                  : 'text-slate-700 hover:bg-blue-50 hover:text-blue-900'
              }`}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─── Main Appointment Page ────────────────────────────────────────────────────
export default function NewAppointmentPage() {
  const [form, setForm] = useState<AppointmentForm>({
    location: '',
    specialty: '',
    doctor: '',
    date: null,
    timeSlot: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const updateForm = (field: keyof AppointmentForm, value: AppointmentForm[typeof field]) => {
    setForm((prev) => {
      // Reset downstream fields when specialty changes
      if (field === 'specialty') return { ...prev, specialty: value as string, doctor: '' }
      return { ...prev, [field]: value }
    })
  }

  const isFormValid =
    form.location &&
    form.specialty &&
    form.doctor &&
    form.date &&
    form.timeSlot

  const availableDoctors = form.specialty ? (DOCTORS[form.specialty] ?? []) : []

  const formatDate = (d: Date | null): string => {
    if (!d) return ''
    return `${d.getDate()} ${MONTH_LABELS[d.getMonth()]} ${d.getFullYear()}`
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-sky-50 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="bg-white rounded-3xl p-12 shadow-2xl border border-slate-100 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={32} className="text-emerald-500" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Janji Dibuat!</h2>
            <p className="text-slate-500 text-sm mb-6">
              Konfirmasi akan dikirim ke email Anda. Silakan datang 15 menit sebelum jadwal.
            </p>
            <div className="bg-slate-50 rounded-2xl p-5 text-left space-y-2.5 mb-6 border border-slate-100">
              {[
                { label: 'Dokter', value: form.doctor },
                { label: 'Lokasi', value: form.location },
                { label: 'Tanggal', value: formatDate(form.date) },
                { label: 'Waktu', value: form.timeSlot },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4">
                  <span className="text-xs text-slate-400 font-semibold">{label}</span>
                  <span className="text-xs text-slate-800 font-bold text-right">{value}</span>
                </div>
              ))}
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
    <div className="min-h-screen bg-sky-100/60 relative flex flex-col">
      <Header />

      {/* ─── Decorative Background Props ───────────────────────────────── */}
      {/* Stethoscope silhouette top-right */}
      <div className="absolute top-20 right-8 opacity-5 pointer-events-none">
        <Stethoscope size={200} className="text-blue-900" strokeWidth={1} />
      </div>
      {/* Medical clipboard bottom-left */}
      <div className="absolute bottom-40 left-8 opacity-5 pointer-events-none">
        <Activity size={160} className="text-blue-900" strokeWidth={1} />
      </div>

      {/* ─── Main Content ─────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col items-center px-4 py-12 relative z-10">

        {/* Page Header */}
        <div className="text-center mb-2">
          <div className="inline-flex items-center gap-2 bg-blue-900/10 text-blue-900 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Calendar size={12} />
            Buat Janji Temu
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-blue-900 tracking-tight uppercase mb-1">
            BOOK AN APPOINTMENT
          </h1>
          <p className="text-sm font-semibold text-blue-700/70 uppercase tracking-widest">
            AT THAFHAN HOSPITAL
          </p>
        </div>

        {/* ─── Form Card ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 mt-8">

          {/* ── Row 1: Location ── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-2">
              <MapPin size={12} className="text-blue-900" />
              Lokasi Rumah Sakit
            </label>
            <select
              value={form.location}
              onChange={(e) => updateForm('location', e.target.value)}
              className={`w-full border rounded-xl px-4 py-3 text-sm font-medium cursor-pointer appearance-none transition-colors ${
                form.location ? 'border-emerald-400 text-slate-800' : 'border-slate-200 text-slate-400'
              }`}
            >
              <option value="">— Pilih Rumah Sakit —</option>
              {LOCATIONS.filter(Boolean).map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          {/* ── Row 1: Specialty ── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-2">
              <Stethoscope size={12} className="text-blue-900" />
              Spesialisasi
            </label>
            <select
              value={form.specialty}
              onChange={(e) => updateForm('specialty', e.target.value)}
              className={`w-full border rounded-xl px-4 py-3 text-sm font-medium cursor-pointer appearance-none transition-colors ${
                form.specialty ? 'border-emerald-400 text-slate-800' : 'border-slate-200 text-slate-400'
              }`}
            >
              <option value="">— Pilih Spesialisasi —</option>
              {SPECIALTIES.filter(Boolean).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* ── Row 2: Doctor ── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-2">
              <User size={12} className="text-blue-900" />
              Dokter
            </label>
            <select
              value={form.doctor}
              onChange={(e) => updateForm('doctor', e.target.value)}
              disabled={!form.specialty}
              className={`w-full border rounded-xl px-4 py-3 text-sm font-medium cursor-pointer appearance-none transition-colors ${
                !form.specialty
                  ? 'border-slate-100 text-slate-300 bg-slate-50 cursor-not-allowed'
                  : form.doctor
                  ? 'border-emerald-400 text-slate-800'
                  : 'border-slate-200 text-slate-400'
              }`}
            >
              <option value="">
                {form.specialty ? '— Pilih Dokter —' : '— Pilih spesialisasi dulu —'}
              </option>
              {availableDoctors.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* ── Row 2: Date Picker ── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-2">
              <Calendar size={12} className="text-blue-900" />
              Tanggal Booking
            </label>
            <MiniCalendar
              value={form.date}
              onChange={(d) => updateForm('date', d)}
            />
            {form.date && (
              <p className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                <CheckCircle size={11} />
                {formatDate(form.date)} dipilih
              </p>
            )}
          </div>

          {/* ── Row 3: Time Slot (full width) ── */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-3">
              <Clock size={12} className="text-blue-900" />
              Pilih Slot Waktu
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => updateForm('timeSlot', slot)}
                  className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                    form.timeSlot === slot
                      ? 'bg-blue-900 text-white border-blue-900 shadow-md'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-900 hover:text-blue-900 hover:bg-blue-50'
                  }`}
                >
                  {slot.split(' - ')[0]}
                  <span className="block text-xs opacity-60 font-normal">
                    – {slot.split(' - ')[1]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Booking Summary (if any fields filled) ────────────────── */}
        {(form.location || form.doctor || form.date) && (
          <div className="max-w-5xl w-full mt-4 bg-blue-900/5 border border-blue-900/15 rounded-2xl px-6 py-4 flex flex-wrap gap-4 items-center">
            <span className="text-xs font-bold text-blue-900 uppercase tracking-widest">Ringkasan:</span>
            {form.location && (
              <span className="flex items-center gap-1.5 text-xs text-slate-700 bg-white rounded-full px-3 py-1 border border-slate-200">
                <MapPin size={10} className="text-blue-900" /> {form.location}
              </span>
            )}
            {form.doctor && (
              <span className="flex items-center gap-1.5 text-xs text-slate-700 bg-white rounded-full px-3 py-1 border border-slate-200">
                <User size={10} className="text-blue-900" /> {form.doctor.split(',')[0]}
              </span>
            )}
            {form.date && (
              <span className="flex items-center gap-1.5 text-xs text-slate-700 bg-white rounded-full px-3 py-1 border border-slate-200">
                <Calendar size={10} className="text-blue-900" /> {formatDate(form.date)}
              </span>
            )}
            {form.timeSlot && (
              <span className="flex items-center gap-1.5 text-xs text-slate-700 bg-white rounded-full px-3 py-1 border border-slate-200">
                <Clock size={10} className="text-blue-900" /> {form.timeSlot}
              </span>
            )}
          </div>
        )}

        {/* ─── Submit Button ──────────────────────────────────────────── */}
        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => isFormValid && setSubmitted(true)}
            disabled={!isFormValid}
            className={`bg-teal-400 text-white text-base font-extrabold py-4 px-14 rounded-full tracking-widest shadow-lg inline-flex items-center justify-center gap-2 transition-all ${
              isFormValid
                ? 'hover:bg-teal-500 hover:scale-105 cursor-pointer hover:shadow-xl'
                : 'opacity-50 cursor-not-allowed'
            }`}
          >
            NEXT
            <ArrowRight size={18} strokeWidth={3} />
          </button>
          <p className="text-xs text-slate-400 mt-3">*Jadwal bisa berubah sewaktu-waktu</p>
        </div>

      </main>

      <Footer />
    </div>
  )
}
