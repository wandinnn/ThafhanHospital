import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const SPECIALTIES = [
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

const BRANCHES = [
  { name: 'ThafhanHospital Jakarta', city: 'Jakarta' },
  { name: 'ThafhanHospital Cikarang', city: 'Cikarang' },
  { name: 'ThafhanHospital Bandung', city: 'Bandung' },
] as const

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'] as const

const TIME_BLOCKS = [
  { start: '08:00', end: '09:00', label: '08:00 - 09:00' },
  { start: '09:00', end: '10:00', label: '09:00 - 10:00' },
  { start: '10:00', end: '11:00', label: '10:00 - 11:00' },
  { start: '11:00', end: '12:00', label: '11:00 - 12:00' },
  { start: '13:00', end: '14:00', label: '13:00 - 14:00' },
  { start: '14:00', end: '15:00', label: '14:00 - 15:00' },
  { start: '15:00', end: '16:00', label: '15:00 - 16:00' },
  { start: '16:00', end: '17:00', label: '16:00 - 17:00' },
] as const

async function main() {
  await prisma.preVisit.deleteMany()
  await prisma.appointment.deleteMany()
  await prisma.scheduleSlot.deleteMany()
  await prisma.session.deleteMany()
  await prisma.doctor.deleteMany()
  await prisma.specialty.deleteMany()
  await prisma.branch.deleteMany()
  await prisma.patient.deleteMany()

  for (const branch of BRANCHES) {
    await prisma.branch.create({ data: branch })
  }

  for (const name of SPECIALTIES) {
    await prisma.specialty.create({ data: { name } })
  }

  const bandung = await prisma.branch.findUniqueOrThrow({
    where: { name: 'ThafhanHospital Bandung' },
  })
  const umum = await prisma.specialty.findUniqueOrThrow({
    where: { name: 'Dokter Umum' },
  })

  const doctor = await prisma.doctor.create({
    data: {
      legacyId: 1,
      name: 'dr. Diva Nur Aulia',
      credentials: 'S.Ked',
      experience: '1 Tahun',
      photo: '/doctors/diva-nur-aulia.png',
      avatarColor: 'from-teal-400 to-teal-600',
      initials: 'DN',
      rating: 5.0,
      reviewCount: 12,
      available: true,
      scheduleJson: JSON.stringify([...DAYS]),
      specialtyId: umum.id,
      branchId: bandung.id,
    },
  })

  for (const day of DAYS) {
    for (const block of TIME_BLOCKS) {
      await prisma.scheduleSlot.create({
        data: {
          doctorId: doctor.id,
          dayOfWeek: day,
          startTime: block.start,
          endTime: block.end,
          label: block.label,
        },
      })
    }
  }

  const passwordHash = await bcrypt.hash('pasien123', 10)
  await prisma.patient.create({
    data: {
      email: 'pasien@thafhan.test',
      passwordHash,
      name: 'Budi Santoso Wijaya',
      mrId: 'MR-2026-99104',
      bloodType: 'O+',
      birthDate: '12 Maret 1985',
    },
  })

  console.log('Seed OK: 3 cabang, specialties, 1 dokter (Diva), 1 pasien demo')
  console.log('Login demo: pasien@thafhan.test / pasien123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
