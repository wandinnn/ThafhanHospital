import type { FooterColumn, NavLink } from '@/types'

export const navLinks: NavLink[] = [
  { label: 'Cari Dokter', href: '/find-doctor' },
  { label: 'Layanan Kesehatan', href: '/services', megaKey: 'layanan' },
  { label: 'AI Symptom Checker', href: '/symptom-checker' },
  { label: 'E-Pharmacy', href: '/pharmacy' },
  { label: 'Spesialis', href: '/specialties' },
  { label: 'Fasilitas', href: '/facilities' },
  { label: 'Bank Darah', href: '/blood-bank' },
  { label: 'Informasi', href: '/about', megaKey: 'informasi' },
]

export const layananMegaLinks = {
  mcu: [
    'Semua Paket',
    'Untuk Wanita',
    'Untuk Pria',
    'Untuk Perusahaan',
    'Penawaran Spesial',
    'Skrining Lite',
    'Skrining Kanker',
    'Skrining Pranikah',
    'Skrining Ginjal',
    'Skrining Umum',
    'Skrining Jantung',
    'Skrining Prakerja',
    'Aplikasi Visa',
    'Lainnya',
  ],
  diagnostik: [
    { label: 'Cek Laboratorium', href: '/services' },
    { label: 'Cek Radiologi', href: '/services' },
  ],
  lainnya: [
    { label: 'Buat Janji Temu', href: '/appointments/new' },
    { label: 'Gift Card', href: '/services/gift-card' },
    { label: 'Bank Darah', href: '/blood-bank' },
    { label: 'Telekonsultasi Digital', href: '/teleconsultation/demo' },
    { label: 'Portal Pasien', href: '/dashboard' },
  ],
}

export const informasiMenuData = [
  {
    title: 'Pusat Pasien',
    links: [
      { label: 'Rumah Sakit Kami', href: '/hospitals' },
      { label: 'Persiapan Kunjungan', href: '/visit-prep' },
      { label: 'Pre-Visit Form', href: '/pre-visit' },
      { label: 'Hubungi Kami', href: '/contact' },
      { label: 'Portal Pasien', href: '/dashboard' },
    ],
  },
  {
    title: 'Tentang ThafhanHospital',
    links: [
      { label: 'Overview & Profil', href: '/about' },
      { label: 'Karir / Lowongan Kerja', href: '/careers' },
    ],
  },
  {
    title: 'Media & Komunitas',
    links: [
      { label: 'Artikel Kesehatan Terkini', href: '/articles' },
      { label: 'FAQ & Pusat Bantuan', href: '/faq' },
      { label: 'Kata Pasien', href: '/patients-stories' },
    ],
  },
]

export const footerColumns: FooterColumn[] = [
  {
    title: 'Tentang Kami',
    links: [
      { label: 'Overview', href: '/about' },
      { label: 'Rumah Sakit Kami', href: '/hospitals' },
      { label: 'Karir', href: '/careers' },
      { label: 'Hubungi Kami', href: '/contact' },
    ],
  },
  {
    title: 'Untuk Pasien',
    links: [
      { label: 'Cari Dokter', href: '/find-doctor' },
      { label: 'Buat Janji', href: '/appointments/new' },
      { label: 'Persiapan Kunjungan', href: '/visit-prep' },
      { label: 'Portal Pasien', href: '/dashboard' },
    ],
  },
  {
    title: 'Layanan',
    links: [
      { label: 'Medical Check Up', href: '/services' },
      { label: 'Spesialisasi', href: '/specialties' },
      { label: 'E-Pharmacy', href: '/pharmacy' },
      { label: 'Bank Darah', href: '/blood-bank' },
    ],
  },
  {
    title: 'Informasi',
    links: [
      { label: 'Artikel Kesehatan', href: '/articles' },
      { label: 'Kata Pasien', href: '/patients-stories' },
      { label: 'Fasilitas', href: '/facilities' },
      { label: 'Symptom Checker', href: '/symptom-checker' },
    ],
  },
]
