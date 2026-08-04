import type { PatientProfile } from '@/types'

export const MOCK_PATIENT: PatientProfile = {
  name: 'Budi Santoso Wijaya',
  mrId: 'MR-2026-99104',
  bloodType: 'O+',
  birthDate: '12 Maret 1985',
  initials: 'BW',
}

export const DASHBOARD_NAV = [
  {
    href: '/dashboard',
    label: 'Ringkasan',
    description: 'Overview kesehatan & akses cepat',
  },
  {
    href: '/dashboard/health-records',
    label: 'Rekam Medis',
    description: 'Kunjungan, lab, dan transaksi',
  },
  {
    href: '/dashboard/wellness',
    label: 'Wellness',
    description: 'Skor prediktif & tren vital',
  },
] as const
