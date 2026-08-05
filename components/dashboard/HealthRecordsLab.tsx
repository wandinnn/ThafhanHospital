'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Download, FileText, Loader2, Trash2, Upload } from 'lucide-react'

type LabResultView = {
  id: string
  title: string
  testDate: string | null
  fileName: string
  sizeBytes: number
  createdAt: string
  downloadUrl: string
}

function formatSize(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`
  return `${(n / (1024 * 1024)).toFixed(1)} MB`
}

export default function HealthRecordsLab() {
  const router = useRouter()
  const fileRef = useRef<HTMLInputElement>(null)
  const [results, setResults] = useState<LabResultView[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [testDate, setTestDate] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')

  const load = async () => {
    try {
      const res = await fetch('/api/lab-results')
      if (res.status === 401) {
        router.push('/login')
        return
      }
      if (res.ok) {
        const data = await res.json()
        setResults(data.results ?? [])
      }
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [router])

  const onUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setNote('')
    if (!file) {
      setError('Pilih file PDF dulu')
      return
    }
    setUploading(true)
    try {
      const body = new FormData()
      body.set('title', title)
      if (testDate) body.set('testDate', testDate)
      body.set('file', file)

      const res = await fetch('/api/lab-results', { method: 'POST', body })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Gagal mengunggah')
        return
      }
      setResults((prev) => [data.result, ...prev])
      setTitle('')
      setTestDate('')
      setFile(null)
      if (fileRef.current) fileRef.current.value = ''
      setNote('Hasil lab berhasil disimpan')
    } catch {
      setError('Tidak dapat terhubung ke server')
    } finally {
      setUploading(false)
    }
  }

  const onDelete = async (id: string) => {
    if (!window.confirm('Hapus dokumen lab ini?')) return
    setDeletingId(id)
    setError('')
    try {
      const res = await fetch(`/api/lab-results/${id}`, { method: 'DELETE' })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Gagal menghapus')
        return
      }
      setResults((prev) => prev.filter((r) => r.id !== id))
    } catch {
      setError('Tidak dapat terhubung ke server')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <p className="text-sm text-slate-400">Memuat dokumen lab...</p>
      </div>
    )
  }

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
        <h3 className="font-black text-slate-900 mb-1">Unggah hasil lab (PDF)</h3>
        <p className="text-xs text-slate-400 mb-4">
          Simpan salinan PDF hasil lab/radiologi ke akun Anda. Maks. 5 MB per file.
        </p>
        <form onSubmit={onUpload} className="space-y-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul, mis. Lab darah lengkap"
            required
            minLength={2}
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
          />
          <input
            value={testDate}
            onChange={(e) => setTestDate(e.target.value)}
            placeholder="Tanggal pemeriksaan (opsional), mis. 5 Agustus 2026"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm"
          />
          <input
            ref={fileRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm text-slate-600"
          />
          <button
            type="submit"
            disabled={uploading || !title.trim() || !file}
            className="inline-flex items-center gap-2 bg-blue-900 text-white text-xs font-bold px-4 py-2.5 rounded-full disabled:opacity-50"
          >
            {uploading ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
            {uploading ? 'Mengunggah...' : 'Simpan PDF'}
          </button>
        </form>
        {error ? <p className="text-xs text-rose-600 mt-3">{error}</p> : null}
        {note ? <p className="text-xs text-teal-700 font-semibold mt-3">{note}</p> : null}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h3 className="font-black text-slate-900">Dokumen Lab & Radiologi</h3>
          <p className="text-xs text-slate-400 mt-1">{results.length} dokumen tersimpan</p>
        </div>
        {results.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-400">
            Belum ada PDF. Unggah hasil lab di atas untuk mulai.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {results.map((item) => (
              <div key={item.id} className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText size={18} className="text-red-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-slate-800 truncate">{item.title}</p>
                    <p className="text-xs text-slate-400 truncate">
                      {item.testDate || 'Tanpa tanggal'} · {item.fileName} ·{' '}
                      {formatSize(item.sizeBytes)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={item.downloadUrl}
                    className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full bg-blue-900 text-white hover:bg-blue-800"
                  >
                    <Download size={12} />
                    Unduh
                  </a>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    disabled={deletingId === item.id}
                    className="p-2 text-slate-400 hover:text-rose-600 disabled:opacity-50"
                    aria-label={`Hapus ${item.title}`}
                  >
                    {deletingId === item.id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Trash2 size={14} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
