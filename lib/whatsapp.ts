import { WHATSAPP_URL } from '@/lib/constants'

const WA_NUMBER = '6281324825060'

export function buildWaUrl(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
}

export function bookingConfirmMessage(a: {
  code: string
  doctor: string
  location: string
  date: string
  timeSlot: string
  forName?: string | null
  forRelation?: string | null
}) {
  const forLine =
    a.forName && a.forRelation && a.forRelation !== 'Diri sendiri'
      ? `\nUntuk: ${a.forName} (${a.forRelation})`
      : a.forName
        ? `\nUntuk: ${a.forName}`
        : ''
  return `Halo ThafhanHospital, saya ingin konfirmasi janji:
Kode: ${a.code}${forLine}
Dokter: ${a.doctor}
Lokasi: ${a.location}
Tanggal: ${a.date}
Waktu: ${a.timeSlot}`
}

export function bookingCancelMessage(a: {
  code: string
  doctor: string
  location: string
  date: string
  timeSlot: string
}) {
  return `Halo ThafhanHospital, saya ingin membatalkan janji temu:
Kode: ${a.code}
Dokter: ${a.doctor}
Lokasi: ${a.location}
Tanggal: ${a.date}
Waktu: ${a.timeSlot}

Mohon konfirmasi pembatalan. Terima kasih.`
}

export function bookingReminderMessage(a: {
  code: string
  doctor: string
  location: string
  date: string
  timeSlot: string
}) {
  return `Halo ThafhanHospital, pengingat kunjungan saya:
Kode: ${a.code}
Dokter: ${a.doctor}
Lokasi: ${a.location}
Tanggal: ${a.date}
Waktu: ${a.timeSlot}
Mohon konfirmasi / info persiapan. Terima kasih.`
}

export function serviceOrderMessage(o: {
  code: string
  totalFormatted: string
  items: string[]
}) {
  const list = o.items.map((item, i) => `${i + 1}. ${item}`).join('\n')
  return `Halo ThafhanHospital, saya ingin konfirmasi pesanan layanan (PENDING):
Kode: ${o.code}
Total estimasi: ${o.totalFormatted}

Paket:
${list}

Mohon info jadwal & cara pembayaran. Terima kasih.`
}

export function teleconsultMessage(a: {
  code: string
  doctor: string
  date: string
  timeSlot: string
  meetingUrl: string
}) {
  return `Halo ThafhanHospital, saya siap untuk telekonsultasi:
Kode: ${a.code}
Dokter: ${a.doctor}
Tanggal: ${a.date}
Waktu: ${a.timeSlot}
Link ruang: ${a.meetingUrl}`
}

export function defaultWaUrl() {
  return WHATSAPP_URL
}

export function buildMeetingUrl(bookingCode: string) {
  const room = `ThafhanHospital-${bookingCode.replace(/[^a-zA-Z0-9]/g, '')}`
  return `https://meet.jit.si/${room}`
}

export function donorRegisterMessage(branch?: string) {
  return `Halo ThafhanHospital, saya ingin daftar donor darah.
Nama:
Usia:
Golongan darah:
Cabang pilihan: ${branch || '(Jakarta / Cikarang / Bandung)'}
Tanggal tersedia:
Catatan:`
}

export function bloodNeedMessage(bloodType: string, branch: string) {
  return `Halo ThafhanHospital, saya membutuhkan informasi / permintaan darah.
Golongan: ${bloodType}
Cabang: ${branch}
Keperluan:
Kontak:`
}
