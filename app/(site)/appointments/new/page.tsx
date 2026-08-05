'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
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
  Copy,
  MessageCircle,
} from 'lucide-react'
import { HOSPITAL_BRANCHES, WHATSAPP_URL } from '@/lib/constants'
import { DOCTORS_BY_SPECIALTY, SPECIALTIES as SHARED_SPECIALTIES } from '@/data/doctors'
import {
  generateBookingCode,
  saveAppointment,
  type StoredAppointment,
} from '@/lib/booking'
import { bookingConfirmMessage, buildWaUrl } from '@/lib/whatsapp'
import { primaryConsultRange } from '@/lib/pricing'
import { SELF_BOOKING_KEY, formatForLabel, type FamilyMemberView } from '@/lib/family'

interface AppointmentForm {
  location: string
  specialty: string
  doctor: string
  date: Date | null
  timeSlot: string
}

const LOCATIONS = ['', ...HOSPITAL_BRANCHES]
const SPECIALTIES = ['', ...SHARED_SPECIALTIES]
const DOCTORS = DOCTORS_BY_SPECIALTY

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

const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const MONTH_LABELS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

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
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear((y) => y - 1)
    } else setViewMonth((m) => m - 1)
  }

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear((y) => y + 1)
    } else setViewMonth((m) => m + 1)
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

      <div className="grid grid-cols-7 mb-2">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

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

export default function NewAppointmentPage() {
  const [form, setForm] = useState<AppointmentForm>({
    location: '',
    specialty: '',
    doctor: '',
    date: null,
    timeSlot: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [booking, setBooking] = useState<StoredAppointment | null>(null)
  const [copied, setCopied] = useState(false)
  const [prefillNote, setPrefillNote] = useState(false)
  const [doctorId, setDoctorId] = useState<string>('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [familyMembers, setFamilyMembers] = useState<FamilyMemberView[]>([])
  const [selfName, setSelfName] = useState('Saya')
  const [bookingFor, setBookingFor] = useState(SELF_BOOKING_KEY)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const location = params.get('location') || ''
    const specialty = params.get('specialty') || ''
    const doctor = params.get('doctor') || ''
    const id = params.get('doctorId') || ''

    if (id) setDoctorId(id)

    if (!location && !specialty && !doctor) return

    setForm((prev) => ({
      ...prev,
      location: location && HOSPITAL_BRANCHES.includes(location as (typeof HOSPITAL_BRANCHES)[number])
        ? location
        : prev.location,
      specialty: specialty && SHARED_SPECIALTIES.includes(specialty as (typeof SHARED_SPECIALTIES)[number])
        ? specialty
        : prev.specialty,
      doctor: doctor || prev.doctor,
    }))
    setPrefillNote(true)
  }, [])

  useEffect(() => {
    let cancelled = false
    async function loadFamily() {
      try {
        const res = await fetch('/api/family')
        if (!res.ok) return
        const data = await res.json()
        if (cancelled) return
        setSelfName(data.self?.name || 'Saya')
        setFamilyMembers(data.members ?? [])
      } catch {
        // guest / offline — keep self only
      }
    }
    loadFamily()
    return () => {
      cancelled = true
    }
  }, [])

  const updateForm = (field: keyof AppointmentForm, value: AppointmentForm[typeof field]) => {
    setForm((prev) => {
      if (field === 'specialty') return { ...prev, specialty: value as string, doctor: '' }
      return { ...prev, [field]: value }
    })
  }

  const isFormValid =
    form.location && form.specialty && form.doctor && form.date && form.timeSlot

  const availableDoctors = form.specialty ? (DOCTORS[form.specialty] ?? []) : []

  const formatDate = (d: Date | null): string => {
    if (!d) return ''
    return `${d.getDate()} ${MONTH_LABELS[d.getMonth()]} ${d.getFullYear()}`
  }

  const handleSubmit = async () => {
    if (!isFormValid || !form.date) return
    setSubmitError('')
    setSubmitting(true)

    const selectedMember =
      bookingFor !== SELF_BOOKING_KEY
        ? familyMembers.find((m) => m.id === bookingFor)
        : null
    const forName = selectedMember?.name || selfName
    const forRelation = selectedMember?.relation || 'Diri sendiri'

    const localFallback: StoredAppointment = {
      code: generateBookingCode(),
      doctor: form.doctor,
      specialty: form.specialty,
      location: form.location,
      date: formatDate(form.date),
      timeSlot: form.timeSlot,
      createdAt: new Date().toISOString(),
      forName,
      forRelation,
      familyMemberId: selectedMember?.id ?? null,
    }

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctorId || 1,
          date: formatDate(form.date),
          timeSlot: form.timeSlot,
          location: form.location,
          specialty: form.specialty,
          familyMemberId: bookingFor === SELF_BOOKING_KEY ? null : bookingFor,
        }),
      })

      if (res.status === 401) {
        window.location.href = `/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`
        return
      }

      const data = await res.json()
      if (!res.ok) {
        setSubmitError(data.error || 'Gagal membuat janji')
        setSubmitting(false)
        return
      }

      const appointment: StoredAppointment = {
        code: data.appointment.code,
        doctor: data.appointment.doctor,
        specialty: data.appointment.specialty,
        location: data.appointment.location,
        date: data.appointment.date,
        timeSlot: data.appointment.timeSlot,
        createdAt: data.appointment.createdAt,
        meetingUrl: data.appointment.meetingUrl,
        forName: data.appointment.forName,
        forRelation: data.appointment.forRelation,
        familyMemberId: data.appointment.familyMemberId,
      }
      saveAppointment(appointment)
      setBooking(appointment)
      setSubmitted(true)
    } catch {
      saveAppointment(localFallback)
      setBooking(localFallback)
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCopyCode = async () => {
    if (!booking) return
    try {
      await navigator.clipboard.writeText(booking.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const waConfirmUrl = booking
    ? buildWaUrl(bookingConfirmMessage(booking))
    : WHATSAPP_URL

  if (submitted && booking) {
    return (
      <div className="min-h-screen bg-sky-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={32} className="text-emerald-500" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Janji Dibuat!</h2>
            <p className="text-slate-500 text-sm mb-6">
              Simpan kode booking Anda. Datang 15 menit sebelum jadwal.
            </p>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-5">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-900/60 mb-1">
                Kode Booking
              </p>
              <p className="text-2xl font-black text-blue-900 tracking-wider mb-3">{booking.code}</p>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 bg-white border border-blue-100 px-3 py-1.5 rounded-full hover:bg-blue-50 transition-colors"
              >
                <Copy size={12} />
                {copied ? 'Tersalin!' : 'Salin kode'}
              </button>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 text-left space-y-2.5 mb-4 border border-slate-100">
              {[
                {
                  label: 'Untuk',
                  value: formatForLabel(booking.forName, booking.forRelation) || selfName,
                },
                { label: 'Dokter', value: booking.doctor },
                { label: 'Spesialisasi', value: booking.specialty },
                { label: 'Lokasi', value: booking.location },
                { label: 'Tanggal', value: booking.date },
                { label: 'Waktu', value: booking.timeSlot },
                {
                  label: 'Estimasi biaya',
                  value: primaryConsultRange(booking.specialty).rangeText,
                },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4">
                  <span className="text-xs text-slate-400 font-semibold">{label}</span>
                  <span className="text-xs text-slate-800 font-bold text-right">{value}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 text-left mb-6">
              {primaryConsultRange(booking.specialty).note}
            </p>

            <div className="flex flex-col gap-3">
              <Link
                href={`/pre-visit?code=${encodeURIComponent(booking.code)}`}
                className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-teal-400 transition-all"
              >
                Isi Pre-Visit (5 pertanyaan)
              </Link>
              {booking.meetingUrl ? (
                <a
                  href={booking.meetingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-teal-200 text-teal-700 text-sm font-semibold px-6 py-3 rounded-full hover:bg-teal-50 transition-all"
                >
                  Link telekonsultasi (Jitsi)
                </a>
              ) : null}
              <Link
                href="/visit-prep"
                className="inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 text-sm font-semibold px-6 py-3 rounded-full hover:border-blue-300 transition-all"
              >
                Panduan persiapan kunjungan
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 bg-blue-900 text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-blue-800 transition-all"
              >
                Lihat di Portal Pasien <ArrowRight size={14} />
              </Link>
              <a
                href={waConfirmUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-emerald-400 transition-all"
              >
                <MessageCircle size={15} />
                Konfirmasi via WhatsApp
              </a>
              <Link
                href="/find-doctor"
                className="text-sm font-semibold text-slate-500 hover:text-blue-900 transition-colors"
              >
                Cari dokter lain
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sky-100/60 relative flex flex-col">
      <div className="absolute top-20 right-8 opacity-5 pointer-events-none">
        <Stethoscope size={200} className="text-blue-900" strokeWidth={1} />
      </div>
      <div className="absolute bottom-40 left-8 opacity-5 pointer-events-none">
        <Activity size={160} className="text-blue-900" strokeWidth={1} />
      </div>

      <main className="flex-1 flex flex-col items-center px-4 py-12 relative z-10">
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
          {prefillNote && (
            <p className="mt-3 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 inline-flex px-3 py-1.5 rounded-full font-semibold">
              Form terisi otomatis dari pilihan dokter Anda
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 mt-8">
          <div className="md:col-span-2">
            <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-2">
              <User size={12} className="text-blue-900" />
              Booking untuk siapa
            </label>
            <select
              value={bookingFor}
              onChange={(e) => setBookingFor(e.target.value)}
              className="w-full border border-emerald-400 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 cursor-pointer appearance-none"
            >
              <option value={SELF_BOOKING_KEY}>
                {selfName} (Diri sendiri)
              </option>
              {familyMembers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.relation})
                </option>
              ))}
            </select>
            <p className="mt-2 text-[11px] text-slate-400">
              Tambah anggota keluarga dari Portal Pasien jika belum ada di daftar.
            </p>
          </div>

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
                {!form.specialty
                  ? '— Pilih spesialisasi dulu —'
                  : availableDoctors.length === 0
                  ? '— Belum ada dokter untuk spesialisasi ini —'
                  : '— Pilih Dokter —'}
              </option>
              {availableDoctors.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {form.specialty && availableDoctors.length === 0 && (
              <p className="mt-2 text-xs text-amber-600">
                Dokter untuk spesialisasi ini akan ditambahkan kemudian. Sementara pilih Dokter Umum.
              </p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-600 mb-2">
              <Calendar size={12} className="text-blue-900" />
              Tanggal Booking
            </label>
            <MiniCalendar value={form.date} onChange={(d) => updateForm('date', d)} />
            {form.date && (
              <p className="mt-2 text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                <CheckCircle size={11} />
                {formatDate(form.date)} dipilih
              </p>
            )}
          </div>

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

        <div className="mt-7 text-center">
          {submitError ? (
            <p className="text-sm text-rose-600 mb-3">{submitError}</p>
          ) : null}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isFormValid || submitting}
            className={`bg-teal-400 text-white text-base font-extrabold py-4 px-14 rounded-full tracking-widest shadow-lg inline-flex items-center justify-center gap-2 transition-all ${
              isFormValid && !submitting
                ? 'hover:bg-teal-500 hover:scale-105 cursor-pointer hover:shadow-xl'
                : 'opacity-50 cursor-not-allowed'
            }`}
          >
            {submitting ? 'MENYIMPAN...' : 'NEXT'}
            <ArrowRight size={18} strokeWidth={3} />
          </button>
          <p className="text-xs text-slate-400 mt-3">
            Membuat janji membutuhkan akun. Belum masuk?{' '}
            <Link
              href={`/login?next=${encodeURIComponent('/appointments/new')}`}
              className="font-semibold text-blue-900"
            >
              Masuk dulu
            </Link>
          </p>
          <p className="text-xs text-slate-400 mt-3">*Jadwal bisa berubah sewaktu-waktu</p>
        </div>
      </main>
    </div>
  )
}
