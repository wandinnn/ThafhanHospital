/** Antrean poliklinik — nomor + ETA ilustratif (bukan hardware display). */

const MINUTES_PER_PATIENT = 12

export function specialtyPrefix(specialty: string) {
  const s = specialty.trim().toLowerCase()
  if (s.includes('umum')) return 'UM'
  if (s.includes('kardiolog')) return 'KA'
  if (s.includes('dalam')) return 'PD'
  if (s.includes('anak')) return 'AN'
  if (s.includes('gigi')) return 'GI'
  if (s.includes('mata')) return 'MT'
  if (s.includes('saraf') || s.includes('neuro')) return 'SN'
  const letters = specialty.replace(/[^A-Za-z]/g, '').toUpperCase()
  return (letters.slice(0, 2) || 'PL').padEnd(2, 'X')
}

export function formatQueueCode(prefix: string, number: number) {
  return `${prefix}-${String(number).padStart(3, '0')}`
}

export function estimateEtaMinutes(ahead: number) {
  if (ahead <= 0) return 5
  return ahead * MINUTES_PER_PATIENT
}

export function etaLabel(ahead: number) {
  const mins = estimateEtaMinutes(ahead)
  if (ahead <= 0) return 'Giliran Anda segera — siapkan diri di area tunggu'
  if (ahead === 1) return `Estimasi ~${mins} menit (1 pasien di depan)`
  return `Estimasi ~${mins} menit (${ahead} pasien di depan)`
}

export function queueStatusLabel(status: string) {
  if (status === 'CALLED') return 'Dipanggil'
  if (status === 'DONE') return 'Selesai'
  if (status === 'CANCELLED') return 'Dibatalkan'
  return 'Menunggu'
}
