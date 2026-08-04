import { createHash, randomBytes } from 'crypto'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export const SESSION_COOKIE = 'thafhan_session'
const SESSION_DAYS = 14

export function hashPassword(password: string) {
  return bcrypt.hash(password, 10)
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

export function createSessionToken() {
  return randomBytes(32).toString('hex')
}

export function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

export async function createSession(patientId: string) {
  const token = createSessionToken()
  const tokenHash = hashToken(token)
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + SESSION_DAYS)

  await prisma.session.create({
    data: {
      token: tokenHash,
      patientId,
      expiresAt,
    },
  })

  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  })

  return token
}

export async function destroySession() {
  const token = cookies().get(SESSION_COOKIE)?.value
  if (token) {
    await prisma.session.deleteMany({ where: { token: hashToken(token) } })
  }
  cookies().set(SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  })
}

export async function getCurrentPatient() {
  const token = cookies().get(SESSION_COOKIE)?.value
  if (!token) return null

  const session = await prisma.session.findUnique({
    where: { token: hashToken(token) },
    include: { patient: true },
  })

  if (!session || session.expiresAt < new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } }).catch(() => undefined)
    }
    return null
  }

  return session.patient
}

export function generateMrId() {
  const stamp = Date.now().toString().slice(-6)
  const rand = Math.floor(Math.random() * 90 + 10)
  return `MR-2026-${stamp}${rand}`
}

export function generateBookingCode() {
  const stamp = Date.now().toString().slice(-6)
  const rand = Math.floor(Math.random() * 90 + 10)
  return `THF-${stamp}${rand}`
}

export function patientPublic(patient: {
  id: string
  email: string
  name: string
  mrId: string
  bloodType: string | null
  birthDate: string | null
}) {
  return {
    id: patient.id,
    email: patient.email,
    name: patient.name,
    mrId: patient.mrId,
    bloodType: patient.bloodType,
    birthDate: patient.birthDate,
    initials: patient.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join(''),
  }
}
