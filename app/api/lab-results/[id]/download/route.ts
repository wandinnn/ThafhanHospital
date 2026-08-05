import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'
import { readLabPdf } from '@/lib/lab-storage'

type Params = { params: { id: string } }

export async function GET(_req: Request, { params }: Params) {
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

  const data = await readLabPdf(result.storedPath)
  if (!data) {
    return NextResponse.json({ error: 'File tidak tersedia di server' }, { status: 404 })
  }

  const safeName = result.fileName.replace(/[^\w.\- ()\[\]]+/g, '_') || 'hasil-lab.pdf'

  return new NextResponse(new Uint8Array(data), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${safeName}"`,
      'Content-Length': String(data.length),
      'Cache-Control': 'private, no-store',
    },
  })
}
