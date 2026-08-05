import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const [doctors, patients, branches, appointments, orders, specialties, bloodStocks] =
    await Promise.all([
      prisma.doctor.count(),
      prisma.patient.count(),
      prisma.branch.count(),
      prisma.appointment.count(),
      prisma.serviceOrder.count(),
      prisma.specialty.count(),
      prisma.bloodStock.count(),
    ])

  const demo = await prisma.patient.findUnique({
    where: { email: 'naufal@pasien.com' },
    select: { email: true, name: true, mrId: true },
  })

  const diva = await prisma.doctor.findFirst({
    where: { legacyId: 1 },
    include: { specialty: true, branch: true },
  })

  console.log(
    JSON.stringify(
      {
        ok: doctors >= 1 && patients >= 1 && branches === 3 && bloodStocks === 24,
        counts: {
          doctors,
          patients,
          branches,
          appointments,
          orders,
          specialties,
          bloodStocks,
        },
        demoPatient: demo,
        doctor: diva
          ? {
              name: diva.name,
              specialty: diva.specialty.name,
              branch: diva.branch.name,
            }
          : null,
      },
      null,
      2
    )
  )
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
