import { NextResponse } from 'next/server'
import { getCurrentPatient, patientPublic } from '@/lib/auth'

export async function GET() {
  const patient = await getCurrentPatient()
  if (!patient) {
    return NextResponse.json({ patient: null }, { status: 401 })
  }
  return NextResponse.json({ patient: patientPublic(patient) })
}
