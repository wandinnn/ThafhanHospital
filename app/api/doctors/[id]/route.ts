import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { mapDoctor } from '@/lib/mappers'

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const legacyId = Number(params.id)
  const doctor = Number.isFinite(legacyId)
    ? await prisma.doctor.findUnique({
        where: { legacyId },
        include: { specialty: true, branch: true },
      })
    : await prisma.doctor.findUnique({
        where: { id: params.id },
        include: { specialty: true, branch: true },
      })

  if (!doctor) {
    return NextResponse.json({ error: 'Dokter tidak ditemukan' }, { status: 404 })
  }

  return NextResponse.json({ doctor: mapDoctor(doctor) })
}
