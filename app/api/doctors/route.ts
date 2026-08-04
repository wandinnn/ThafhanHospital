import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { mapDoctor } from '@/lib/mappers'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const specialty = searchParams.get('specialty')?.trim()
  const branch = searchParams.get('branch')?.trim()
  const q = searchParams.get('q')?.trim()

  const doctors = await prisma.doctor.findMany({
    where: {
      available: true,
      ...(specialty && specialty !== 'Semua Spesialisasi'
        ? { specialty: { name: specialty } }
        : {}),
      ...(branch ? { branch: { name: branch } } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q } },
              { specialty: { name: { contains: q } } },
              { branch: { name: { contains: q } } },
            ],
          }
        : {}),
    },
    include: { specialty: true, branch: true },
    orderBy: { legacyId: 'asc' },
  })

  return NextResponse.json({ doctors: doctors.map(mapDoctor) })
}
