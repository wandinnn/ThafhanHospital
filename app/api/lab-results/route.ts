import { NextResponse } from 'next/server'
import { randomBytes } from 'crypto'
import { prisma } from '@/lib/prisma'
import { getCurrentPatient } from '@/lib/auth'
import { isPdfFile, MAX_LAB_BYTES, saveLabPdf } from '@/lib/lab-storage'

function serialize(r: {
  id: string
  title: string
  testDate: string | null
  fileName: string
  sizeBytes: number
  createdAt: Date
}) {
  return {
    id: r.id,
    title: r.title,
    testDate: r.testDate,
    fileName: r.fileName,
    sizeBytes: r.sizeBytes,
    createdAt: r.createdAt.toISOString(),
    downloadUrl: `/api/lab-results/${r.id}/download`,
  }
}

export async function GET() {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const results = await prisma.labResult.findMany({
    where: { patientId: patient.id },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ results: results.map(serialize) })
}

export async function POST(req: Request) {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ error: 'Silakan masuk dulu' }, { status: 401 })
  }

  try {
    const form = await req.formData()
    const title = String(form.get('title') || '').trim()
    const testDate = String(form.get('testDate') || '').trim() || null
    const file = form.get('file')

    if (!title || title.length < 2) {
      return NextResponse.json({ error: 'Judul hasil lab wajib diisi' }, { status: 400 })
    }
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'File PDF wajib diunggah' }, { status: 400 })
    }
    if (!isPdfFile(file)) {
      return NextResponse.json({ error: 'Hanya file PDF yang diterima' }, { status: 400 })
    }
    if (file.size <= 0 || file.size > MAX_LAB_BYTES) {
      return NextResponse.json({ error: 'Ukuran file maksimal 5 MB' }, { status: 400 })
    }

    const count = await prisma.labResult.count({ where: { patientId: patient.id } })
    if (count >= 30) {
      return NextResponse.json({ error: 'Maksimal 30 dokumen lab per akun' }, { status: 400 })
    }

    const fileId = randomBytes(12).toString('hex')
    const buffer = Buffer.from(await file.arrayBuffer())
    const storedPath = await saveLabPdf(patient.id, fileId, buffer)

    const result = await prisma.labResult.create({
      data: {
        patientId: patient.id,
        title,
        testDate,
        fileName: file.name.slice(0, 120),
        storedPath,
        mimeType: 'application/pdf',
        sizeBytes: file.size,
      },
    })

    return NextResponse.json({ result: serialize(result) })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal mengunggah hasil lab' }, { status: 500 })
  }
}
