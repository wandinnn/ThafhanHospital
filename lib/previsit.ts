export const PREVISIT_STORAGE_KEY = 'thafhan_previsit'

export interface PreVisitIntake {
  id: string
  bookingCode?: string
  chiefComplaint: string
  duration: string
  allergies: string
  currentMeds: string
  medicalHistory: string
  createdAt: string
}

export function readPreVisits(): PreVisitIntake[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(PREVISIT_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as PreVisitIntake[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function savePreVisit(intake: PreVisitIntake) {
  const existing = readPreVisits().filter((item) => item.id !== intake.id)
  const next = [intake, ...existing].slice(0, 20)
  localStorage.setItem(PREVISIT_STORAGE_KEY, JSON.stringify(next))
  return next
}

export function getLatestPreVisit(bookingCode?: string) {
  const all = readPreVisits()
  if (bookingCode) {
    return all.find((item) => item.bookingCode === bookingCode) ?? all[0] ?? null
  }
  return all[0] ?? null
}
