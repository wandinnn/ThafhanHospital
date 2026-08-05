'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Bell, Calendar, Clock, MapPin, MessageCircle, Ticket, User, Users, Video } from 'lucide-react'
import { readStoredAppointments, type StoredAppointment } from '@/lib/booking'
import {
  bookingCancelMessage,
  bookingReminderMessage,
  buildWaUrl,
} from '@/lib/whatsapp'
import { primaryConsultRange } from '@/lib/pricing'
import { getVisitHorizon } from '@/lib/visit-checklist'
import { formatForLabel, type FamilyMemberView } from '@/lib/family'

type ApiAppointment = StoredAppointment & {
  id?: string
  status?: string
  meetingUrl?: string | null
}

type FilterKey = 'all' | 'self' | string

export default function DashboardAppointments() {
  const router = useRouter()
  const [appointments, setAppointments] = useState<ApiAppointment[]>([])
  const [members, setMembers] = useState<FamilyMemberView[]>([])
  const [selfName, setSelfName] = useState('Saya')
  const [filter, setFilter] = useState<FilterKey>('all')
  const [loading, setLoading] = useState(true)
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const [cancelError, setCancelError] = useState('')
  const [cancelWaUrl, setCancelWaUrl] = useState('')
  const [checkingInId, setCheckingInId] = useState<string | null>(null)
  const [checkInError, setCheckInError] = useState('')
  const [checkInNote, setCheckInNote] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadFamily() {
      try {
        const res = await fetch('/api/family')
        if (!res.ok) return
        const data = await res.json()
        if (!cancelled) {
          setSelfName(data.self?.name || 'Saya')
          setMembers(data.members ?? [])
        }
      } catch {
        // ignore
      }
    }

    async function load() {
      try {
        const res = await fetch('/api/appointments')
        if (res.status === 401) {
          router.push('/login')
          return
        }
        if (res.ok) {
          const data = await res.json()
          if (!cancelled) {
            setAppointments(data.appointments ?? [])
            setLoading(false)
          }
          return
        }
      } catch {
        // fallback localStorage
      }

      if (!cancelled) {
        setAppointments(readStoredAppointments())
        setLoading(false)
      }
    }

    load()
    loadFamily()
    const onFamily = () => loadFamily()
    window.addEventListener('thafhan-family-updated', onFamily)
    return () => {
      cancelled = true
      window.removeEventListener('thafhan-family-updated', onFamily)
    }
  }, [router])

  const openCancelWa = (item: ApiAppointment) => {
    const url = buildWaUrl(bookingCancelMessage(item))
    setCancelWaUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const cancelAppointment = async (id?: string) => {
    if (!id) return
    const target = appointments.find((a) => a.id === id)
    if (!target) return
    if (!window.confirm('Batalkan janji temu ini?')) return

    setCancelError('')
    setCancellingId(id)
    try {
      const res = await fetch(`/api/appointments/${id}/cancel`, { method: 'PATCH' })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setCancelError(data.error || 'Gagal membatalkan janji')
        return
      }
      setAppointments((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: 'CANCELLED' } : item))
      )

      if (window.confirm('Janji dibatalkan. Kirim konfirmasi pembatalan ke WhatsApp RS sekarang?')) {
        openCancelWa(target)
      } else {
        setCancelWaUrl(buildWaUrl(bookingCancelMessage(target)))
      }
    } catch {
      setCancelError('Tidak dapat terhubung ke server')
    } finally {
      setCancellingId(null)
    }
  }

  const checkInQueue = async (id?: string) => {
    if (!id) return
    setCheckInError('')
    setCheckInNote('')
    setCheckingInId(id)
    try {
      const res = await fetch('/api/queue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appointmentId: id }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setCheckInError(data.error || 'Gagal check-in antrean')
        return
      }
      const code = data.ticket?.displayCode || ''
      setCheckInNote(
        data.alreadyCheckedIn
          ? `Sudah check-in: ${code}`
          : `Check-in berhasil. Nomor antrean ${code}`
      )
      window.dispatchEvent(new Event('thafhan-queue-updated'))
    } catch {
      setCheckInError('Tidak dapat terhubung ke server')
    } finally {
      setCheckingInId(null)
    }
  }

  if (loading) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6">
        <p className="text-sm text-slate-400">Memuat janji temu...</p>
      </div>
    )
  }

  if (appointments.length === 0) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={18} className="text-blue-900" />
          <h3 className="font-bold text-slate-900">Janji Temu Anda</h3>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          Belum ada janji tersimpan. Buat janji dari Cari Dokter untuk melihatnya di sini.
        </p>
        <Link
          href="/appointments/new"
          className="inline-flex text-xs font-bold text-teal-600 hover:text-teal-700"
        >
          Buat janji sekarang →
        </Link>
      </div>
    )
  }

  const active = appointments.filter((a) => a.status !== 'CANCELLED')
  const filtered = appointments.filter((a) => {
    if (filter === 'all') return true
    if (filter === 'self') {
      return !a.familyMemberId && (!a.forRelation || a.forRelation === 'Diri sendiri')
    }
    return a.familyMemberId === filter
  })
  const latest = filtered.find((a) => a.status !== 'CANCELLED') ?? filtered[0] ?? active[0] ?? appointments[0]
  if (!latest) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={18} className="text-blue-900" />
          <h3 className="font-bold text-slate-900">Janji Temu Anda</h3>
        </div>
        <p className="text-sm text-slate-500 mb-4">Tidak ada janji untuk filter ini.</p>
        <button
          type="button"
          onClick={() => setFilter('all')}
          className="text-xs font-bold text-teal-600"
        >
          Tampilkan semua
        </button>
      </div>
    )
  }
  const isLatestCancelled = latest.status === 'CANCELLED'
  const reminderWa = buildWaUrl(bookingReminderMessage(latest))
  const teleHref = latest.meetingUrl
    ? `/teleconsultation/1?meeting=${encodeURIComponent(latest.meetingUrl)}&code=${encodeURIComponent(latest.code)}`
    : '/teleconsultation/1'
  const latestCancelWa = cancelWaUrl || buildWaUrl(bookingCancelMessage(latest))
  const canCheckIn =
    !isLatestCancelled && !!latest.id && getVisitHorizon(latest.date) === 'H0'
  const forLabel = formatForLabel(latest.forName, latest.forRelation)

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-blue-900" />
          <h3 className="font-bold text-slate-900">Janji Temu Anda</h3>
        </div>
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
            active.length > 0
              ? 'text-emerald-700 bg-emerald-50'
              : 'text-slate-600 bg-slate-100'
          }`}
        >
          {active.length} aktif
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {[
          { key: 'all' as const, label: 'Semua' },
          { key: 'self' as const, label: selfName.split(' ')[0] || 'Saya' },
          ...members.map((m) => ({ key: m.id, label: m.name.split(' ')[0] || m.name })),
        ].map((chip) => (
          <button
            key={chip.key}
            type="button"
            onClick={() => setFilter(chip.key)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
              filter === chip.key
                ? 'bg-blue-900 text-white border-blue-900'
                : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {!isLatestCancelled ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 mb-4 flex items-start gap-2">
          <Bell size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-xs text-amber-900 leading-relaxed mb-2">
              <strong>Pengingat:</strong> Siapkan KTP/asuransi dan datang 15 menit sebelum{' '}
              <strong>{latest.date}</strong> pukul <strong>{latest.timeSlot.split(' - ')[0]}</strong>.
            </p>
            <a
              href={reminderWa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700"
            >
              <MessageCircle size={12} /> Kirim pengingat via WA
            </a>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 mb-4">
          <p className="text-xs text-slate-600 mb-2">
            Janji ini sudah dibatalkan. Beritahu RS via WhatsApp agar jadwal dilepas.
          </p>
          <a
            href={latestCancelWa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700"
          >
            <MessageCircle size={12} /> Konfirmasi pembatalan via WA
          </a>
        </div>
      )}

      {cancelError ? <p className="text-xs text-rose-600 mb-3">{cancelError}</p> : null}
      {checkInError ? <p className="text-xs text-rose-600 mb-3">{checkInError}</p> : null}
      {checkInNote ? <p className="text-xs text-teal-700 font-semibold mb-3">{checkInNote}</p> : null}

      <div
        className={`rounded-xl border p-4 mb-4 ${
          isLatestCancelled
            ? 'border-slate-200 bg-slate-50'
            : 'border-blue-100 bg-blue-50/60'
        }`}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-blue-900/50 mb-1">
              Kode Booking
            </p>
            <p className="text-lg font-black text-blue-900 tracking-wide">{latest.code}</p>
          </div>
          <span
            className={`text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full ${
              isLatestCancelled
                ? 'bg-slate-200 text-slate-600'
                : 'bg-emerald-100 text-emerald-700'
            }`}
          >
            {latest.status || 'CONFIRMED'}
          </span>
        </div>

        <ul className="space-y-2 text-sm text-slate-700">
          {forLabel ? (
            <li className="flex items-start gap-2">
              <Users size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
              <span>
                Untuk <strong>{forLabel}</strong>
              </span>
            </li>
          ) : null}
          <li className="flex items-start gap-2">
            <User size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.doctor}</span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.location}</span>
          </li>
          <li className="flex items-start gap-2">
            <Calendar size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.date}</span>
          </li>
          <li className="flex items-start gap-2">
            <Clock size={14} className="mt-0.5 text-blue-900 flex-shrink-0" />
            <span>{latest.timeSlot}</span>
          </li>
        </ul>

        {!isLatestCancelled && latest.specialty ? (
          <div className="mt-4 rounded-xl bg-white/80 border border-blue-100 p-3">
            <p className="text-[10px] font-black uppercase tracking-widest text-blue-900/50 mb-1">
              Estimasi biaya konsultasi
            </p>
            <p className="text-sm font-black text-blue-900">
              {primaryConsultRange(latest.specialty).rangeText}
            </p>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              {primaryConsultRange(latest.specialty).note}
            </p>
          </div>
        ) : null}

        <div className="mt-4 pt-3 border-t border-blue-100/80 flex flex-wrap gap-3">
          {canCheckIn ? (
            <button
              type="button"
              onClick={() => checkInQueue(latest.id)}
              disabled={checkingInId === latest.id}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800 disabled:opacity-50"
            >
              <Ticket size={13} />
              {checkingInId === latest.id ? 'Check-in...' : 'Check-in antrean'}
            </button>
          ) : null}

          {!isLatestCancelled && latest.id ? (
            <button
              type="button"
              onClick={() => cancelAppointment(latest.id)}
              disabled={cancellingId === latest.id}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 disabled:opacity-50"
            >
              {cancellingId === latest.id ? 'Membatalkan...' : 'Batalkan janji'}
            </button>
          ) : null}

          {isLatestCancelled ? (
            <a
              href={latestCancelWa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"
            >
              <MessageCircle size={13} /> WA pembatalan ke RS
            </a>
          ) : null}

          {!isLatestCancelled && latest.meetingUrl ? (
            <>
              <a
                href={latest.meetingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900"
              >
                <Video size={13} /> Buka ruang telekonsultasi
              </a>
              <Link href={teleHref} className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600">
                Ruang tunggu UI
              </Link>
            </>
          ) : null}
        </div>
      </div>

      {filtered.length > 1 && (
        <div className="space-y-2 mb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Semua janji</p>
          {filtered.slice(0, 5).map((item) => (
            <div
              key={`${item.code}-${item.createdAt}`}
              className="flex items-center justify-between gap-3 text-xs text-slate-600 border-b border-slate-100 pb-2"
            >
              <div className="min-w-0">
                <p className="font-semibold text-slate-800">{item.code}</p>
                <p>
                  {formatForLabel(item.forName, item.forRelation)
                    ? `${formatForLabel(item.forName, item.forRelation)} · `
                    : ''}
                  {item.date} · {item.timeSlot}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={`font-bold ${
                    item.status === 'CANCELLED' ? 'text-slate-400' : 'text-emerald-600'
                  }`}
                >
                  {item.status || 'CONFIRMED'}
                </span>
                {item.status !== 'CANCELLED' && item.id ? (
                  <button
                    type="button"
                    onClick={() => cancelAppointment(item.id)}
                    disabled={cancellingId === item.id}
                    className="font-bold text-rose-600 hover:text-rose-700 disabled:opacity-50"
                  >
                    {cancellingId === item.id ? '...' : 'Batal'}
                  </button>
                ) : (
                  <a
                    href={buildWaUrl(bookingCancelMessage(item))}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-emerald-700"
                  >
                    WA
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Link
        href="/appointments/new"
        className="inline-flex text-xs font-bold text-teal-600 hover:text-teal-700"
      >
        Buat janji baru →
      </Link>
    </div>
  )
}
