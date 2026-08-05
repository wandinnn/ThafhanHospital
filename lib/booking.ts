import type { Doctor } from '@/types'

export const APPOINTMENTS_STORAGE_KEY = 'thafhan_appointments'

export interface StoredAppointment {
  code: string
  doctor: string
  specialty: string
  location: string
  date: string
  timeSlot: string
  createdAt: string
  meetingUrl?: string
  forName?: string | null
  forRelation?: string | null
  familyMemberId?: string | null
}

export function doctorDisplayName(doctor: Doctor) {
  return doctor.credentials ? `${doctor.name}, ${doctor.credentials}` : doctor.name
}

export function buildAppointmentHref(doctor: Doctor) {
  const params = new URLSearchParams({
    doctorId: String(doctor.id),
    location: doctor.hospital,
    specialty: doctor.specialty,
    doctor: doctorDisplayName(doctor),
  })
  return `/appointments/new?${params.toString()}`
}

export function generateBookingCode() {
  const stamp = Date.now().toString().slice(-6)
  const rand = Math.floor(Math.random() * 90 + 10)
  return `THF-${stamp}${rand}`
}

export function readStoredAppointments(): StoredAppointment[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as StoredAppointment[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveAppointment(appointment: StoredAppointment) {
  const existing = readStoredAppointments()
  const next = [appointment, ...existing].slice(0, 20)
  localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(next))
  return next
}
