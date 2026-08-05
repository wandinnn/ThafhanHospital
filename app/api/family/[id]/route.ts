import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'

type Params = { params: { id: string } }

export async function DELETE(_req: Request, { params }: Params) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const member = await prisma.familyMember.findFirst({
    where: { id: params.id, patientId: patient.id },
  })
  if (!member) {
    return NextResponse.json({ error: 'Anggota tidak ditemukan' }, { status: 404 })
  }

  await prisma.familyMember.delete({ where: { id: member.id } })
  return NextResponse.json({ ok: true })
}
