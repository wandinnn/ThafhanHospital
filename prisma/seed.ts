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

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const

/** Seed units per blood type — varies slightly by branch for demo realism */
const STOCK_TEMPLATE: Record<(typeof BLOOD_TYPES)[number], number[]> = {
  'A+': [12, 9, 11],
  'A-': [4, 3, 5],
  'B+': [10, 8, 7],
  'B-': [2, 1, 3],
  'AB+': [6, 5, 4],
  'AB-': [3, 2, 4],
  'O+': [14, 11, 13],
  'O-': [2, 1, 2],
}

async function main() {
  await prisma.preVisit.deleteMany()
  await prisma.appointment.deleteMany()
  await prisma.serviceOrder.deleteMany()
  await prisma.bloodStock.deleteMany()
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

  const allBranches = await prisma.branch.findMany({ orderBy: { name: 'asc' } })
  for (let branchIndex = 0; branchIndex < allBranches.length; branchIndex++) {
    const branch = allBranches[branchIndex]
    for (const bloodType of BLOOD_TYPES) {
      await prisma.bloodStock.create({
        data: {
          branchId: branch.id,
          bloodType,
          units: STOCK_TEMPLATE[bloodType][branchIndex] ?? 0,
        },
      })
    }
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

  const passwordHash = await bcrypt.hash('naufal123', 10)
  await prisma.patient.create({
    data: {
      email: 'naufal@pasien.com',
      passwordHash,
      name: 'Naufal Thafhan',
      mrId: 'MR-2026-99104',
      bloodType: 'O+',
      birthDate: '12 Maret 1985',
    },
  })

  console.log('Seed OK: 3 cabang, blood stock, specialties, 1 dokter (Diva), 1 pasien demo')
  console.log('Login: naufal@pasien.com / naufal123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
