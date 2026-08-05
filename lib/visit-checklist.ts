import type { StoredAppointment } from '@/lib/booking'

const MONTH_LABELS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

export type VisitHorizon = 'H0' | 'H1' | null

export function parseAppointmentDate(dateStr: string): Date | null {
  const parts = dateStr.trim().split(/\s+/)
  if (parts.length < 3) return null
  const day = Number(parts[0])
  const month = MONTH_LABELS.findIndex((m) => m.toLowerCase() === parts[1].toLowerCase())
  const year = Number(parts[2])
  if (!Number.isFinite(day) || month < 0 || !Number.isFinite(year)) return null
  const d = new Date(year, month, day)
  d.setHours(0, 0, 0, 0)
  return d
}

export function getVisitHorizon(dateStr: string, now = new Date()): VisitHorizon {
  const visit = parseAppointmentDate(dateStr)
  if (!visit) return null
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)
  const diffDays = Math.round((visit.getTime() - today.getTime()) / 86400000)
  if (diffDays === 0) return 'H0'
  if (diffDays === 1) return 'H1'
  return null
}

export function findUpcomingVisitChecklist(
  appointments: Array<StoredAppointment & { status?: string }>
) {
  const active = appointments.filter((a) => a.status !== 'CANCELLED')
  for (const appt of active) {
    const horizon = getVisitHorizon(appt.date)
    if (horizon) {
      return { appointment: appt, horizon }
    }
  }
  return null
}

export function buildVisitChecklistItems(input: {
  specialty?: string
  horizon: VisitHorizon
}) {
  const specialty = (input.specialty || '').toLowerCase()
  const isMcu =
    specialty.includes('mcu') ||
    specialty.includes('check') ||
    specialty.includes('skrining') ||
    specialty.includes('medical check')

  const items = [
    { id: 'ktp', label: 'Siapkan KTP / identitas diri', doneHint: false },
    { id: 'asuransi', label: 'Bawa kartu asuransi (jika ada)', doneHint: false },
    { id: 'kode', label: 'Simpan / catat kode booking janji', doneHint: false },
    {
      id: 'datang',
      label:
        input.horizon === 'H0'
          ? 'Datang 15 menit sebelum jadwal hari ini'
          : 'Rencanakan datang 15 menit lebih awal besok',
      doneHint: false,
    },
  ]

  if (isMcu) {
    items.push({
      id: 'puasa',
      label: 'Cek apakah perlu puasa sebelum MCU / lab',
      doneHint: false,
    })
  }

  items.push(
    { id: 'previsit', label: 'Isi pre-visit (5 pertanyaan) jika belum', doneHint: false },
    { id: 'parkir', label: 'Siapkan rute & parkir cabang', doneHint: false }
  )

  return items
}

export function horizonLabel(horizon: VisitHorizon) {
  if (horizon === 'H0') return 'Hari ini (H-0)'
  if (horizon === 'H1') return 'Besok (H-1)'
  return ''
}
