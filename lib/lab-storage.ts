import path from 'path'
import { mkdir, writeFile, readFile, unlink } from 'fs/promises'

export const LAB_UPLOAD_ROOT = path.join(process.cwd(), 'uploads', 'lab')
export const MAX_LAB_BYTES = 5 * 1024 * 1024

export function isPdfFile(file: { type: string; name: string }) {
  const mimeOk = file.type === 'application/pdf' || file.type === ''
  const nameOk = file.name.toLowerCase().endsWith('.pdf')
  return mimeOk && nameOk
}

export function patientLabDir(patientId: string) {
  return path.join(LAB_UPLOAD_ROOT, patientId)
}

/** Relative path stored in DB — never serve arbitrary paths. */
export function toStoredPath(patientId: string, fileId: string) {
  return path.posix.join('uploads', 'lab', patientId, `${fileId}.pdf`)
}

export function resolveStoredPath(storedPath: string) {
  const normalized = storedPath.replace(/\\/g, '/')
  if (!normalized.startsWith('uploads/lab/') || normalized.includes('..')) {
    return null
  }
  const abs = path.resolve(process.cwd(), ...normalized.split('/'))
  const root = path.resolve(process.cwd(), 'uploads', 'lab')
  if (abs !== root && !abs.startsWith(root + path.sep)) return null
  return abs
}

export async function saveLabPdf(patientId: string, fileId: string, buffer: Buffer) {
  const dir = patientLabDir(patientId)
  await mkdir(dir, { recursive: true })
  const abs = path.join(dir, `${fileId}.pdf`)
  await writeFile(abs, buffer)
  return toStoredPath(patientId, fileId)
}

export async function readLabPdf(storedPath: string) {
  const abs = resolveStoredPath(storedPath)
  if (!abs) return null
  try {
    return await readFile(abs)
  } catch {
    return null
  }
}

export async function deleteLabPdf(storedPath: string) {
  const abs = resolveStoredPath(storedPath)
  if (!abs) return
  await unlink(abs).catch(() => undefined)
}
