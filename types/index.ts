export type SearchCategory = 'Semua' | 'Dokter' | 'Lokasi'

export interface NavLink {
  label: string
  href: string
  megaKey?: 'layanan' | 'informasi'
}

export interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

export interface Doctor {
  id: number
  name: string
  credentials: string
  specialty: string
  hospital: string
  rating: number
  reviewCount: number
  experience: string
  schedule: string[]
  available: boolean
  avatarColor: string
  initials: string
  /** Public path under /public, e.g. /doctors/name.png */
  photo?: string
}

export interface PatientProfile {
  name: string
  mrId: string
  bloodType: string
  birthDate?: string
  initials: string
}

export interface InfoPageMeta {
  title: string
  description: string
  eyebrow: string
}
