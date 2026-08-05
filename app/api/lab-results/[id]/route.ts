import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'
import { deleteLabPdf } from '@/lib/lab-storage'

type Params = { params: { id: string } }

export async function DELETE(_req: Request, { params }: Params) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const result = await prisma.labResult.findFirst({
    where: { id: params.id, patientId: patient.id },
  })
  if (!result) {
    return NextResponse.json({ error: 'Dokumen tidak ditemukan' }, { status: 404 })
  }

  await deleteLabPdf(result.storedPath)
  await prisma.labResult.delete({ where: { id: result.id } })
  return NextResponse.json({ ok: true })
}
