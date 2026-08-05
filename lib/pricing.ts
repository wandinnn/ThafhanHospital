/** Estimasi biaya ilustratif — bukan tarif resmi admisi. */

export type CostLine = {
  label: string
  min: number
  max: number
}

export type VisitEstimate = {
  specialty: string
  lines: CostLine[]
  note: string
}

const DEFAULT_LINES: CostLine[] = [
  { label: 'Konsultasi awal', min: 150000, max: 250000 },
  { label: 'Kontrol ulang', min: 100000, max: 200000 },
  { label: 'Telekonsultasi', min: 120000, max: 220000 },
]

const BY_SPECIALTY: Record<string, CostLine[]> = {
  'Dokter Umum': [
    { label: 'Konsultasi awal', min: 100000, max: 175000 },
    { label: 'Kontrol ulang', min: 75000, max: 150000 },
    { label: 'Telekonsultasi', min: 90000, max: 160000 },
  ],
  Kardiologi: [
    { label: 'Konsultasi awal', min: 250000, max: 450000 },
    { label: 'Kontrol ulang', min: 200000, max: 350000 },
    { label: 'Telekonsultasi', min: 200000, max: 350000 },
  ],
  'Penyakit Dalam': [
    { label: 'Konsultasi awal', min: 200000, max: 350000 },
    { label: 'Kontrol ulang', min: 150000, max: 275000 },
    { label: 'Telekonsultasi', min: 150000, max: 275000 },
  ],
  'Ilmu Kesehatan Anak': [
    { label: 'Konsultasi awal', min: 175000, max: 300000 },
    { label: 'Kontrol ulang', min: 125000, max: 250000 },
    { label: 'Telekonsultasi', min: 125000, max: 225000 },
  ],
}

export function formatIdr(n: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

export function formatIdrRange(min: number, max: number) {
  return `${formatIdr(min)} – ${formatIdr(max)}`
}

export function getVisitEstimate(specialty: string): VisitEstimate {
  const lines = BY_SPECIALTY[specialty] ?? DEFAULT_LINES
  return {
    specialty,
    lines,
    note: 'Estimasi saja. Belum termasuk lab, obat, atau tindakan. Tarif final dikonfirmasi admisi cabang.',
  }
}

export function primaryConsultRange(specialty: string) {
  const estimate = getVisitEstimate(specialty)
  const primary = estimate.lines[0]
  return {
    label: primary.label,
    rangeText: formatIdrRange(primary.min, primary.max),
    min: primary.min,
    max: primary.max,
    note: estimate.note,
  }
}
