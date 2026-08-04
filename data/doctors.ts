import type { Doctor } from '@/types'
import { HOSPITAL_BRANCHES } from '@/lib/constants'

/** Daftar spesialisasi tetap lengkap (fitur/menu sama). Dokter diisi bertahap. */
export const SPECIALTIES = [
  'Dokter Umum',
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
] as const

/**
 * Dokter per spesialisasi.
 * Sementara hanya Dokter Umum terisi (dr. Diva Nur Aulia).
 * Spesialisasi lain sengaja kosong — diisi nanti.
 */
export const DOCTORS_BY_SPECIALTY: Record<string, string[]> = {
  'Dokter Umum': ['dr. Diva Nur Aulia, S.Ked'],
  'Kandungan dan Kebidanan': [],
  'Ortopedi (Tulang dan Traumatologi)': [],
  Kardiologi: [],
  'Penyakit Dalam': [],
  Neurologi: [],
  'Ilmu Kesehatan Anak': [],
  Onkologi: [],
  Dermatologi: [],
  'Mata (Oftalmologi)': [],
  'THT (Telinga Hidung Tenggorok)': [],
}

/** Data dokter aktif untuk Find Doctor. Sementara 1 dokter. */
export const doctorsData: Doctor[] = [
  {
    id: 1,
    name: 'dr. Diva Nur Aulia',
    credentials: 'S.Ked',
    specialty: 'Dokter Umum',
    hospital: HOSPITAL_BRANCHES[2],
    rating: 5.0,
    reviewCount: 12,
    experience: '1 Tahun',
    schedule: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
    available: true,
    avatarColor: 'from-teal-400 to-teal-600',
    initials: 'DN',
    photo: '/doctors/diva-nur-aulia.png',
  },
]

export function getDoctorById(id: number | string) {
  const numericId = typeof id === 'string' ? Number(id) : id
  return doctorsData.find((doc) => doc.id === numericId)
}
