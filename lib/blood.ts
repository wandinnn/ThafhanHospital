export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const

export type BloodStatus = 'Tersedia' | 'Terbatas' | 'Kritis'

export function bloodStatusFromUnits(units: number): BloodStatus {
  if (units <= 2) return 'Kritis'
  if (units <= 5) return 'Terbatas'
  return 'Tersedia'
}

export function bloodStatusTone(status: BloodStatus) {
  if (status === 'Kritis') return 'text-rose-700 bg-rose-50'
  if (status === 'Terbatas') return 'text-amber-700 bg-amber-50'
  return 'text-emerald-700 bg-emerald-50'
}
