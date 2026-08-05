'use client'

import { useEffect, useState } from 'react'
import { Users, Plus, Trash2 } from 'lucide-react'
import { FAMILY_RELATIONS, type FamilyMemberView } from '@/lib/family'

export default function DashboardFamily() {
  const [selfName, setSelfName] = useState('')
  const [members, setMembers] = useState<FamilyMemberView[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [relation, setRelation] = useState<(typeof FAMILY_RELATIONS)[number]>('Anak')
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const res = await fetch('/api/family')
      if (!res.ok) {
        setLoading(false)
        return
      }
      const data = await res.json()
      setSelfName(data.self?.name || '')
      setMembers(data.members ?? [])
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const addMember = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const res = await fetch('/api/family', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, relation }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Gagal menambah anggota')
        return
      }
      setMembers((prev) => [...prev, data.member])
      setName('')
      setOpen(false)
      window.dispatchEvent(new Event('thafhan-family-updated'))
    } catch {
      setError('Tidak dapat terhubung ke server')
    } finally {
      setSaving(false)
    }
  }

  const removeMember = async (id: string) => {
    if (!window.confirm('Hapus anggota keluarga ini?')) return
    setDeletingId(id)
    setError('')
    try {
      const res = await fetch(`/api/family/${id}`, { method: 'DELETE' })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Gagal menghapus')
        return
      }
      setMembers((prev) => prev.filter((m) => m.id !== id))
      window.dispatchEvent(new Event('thafhan-family-updated'))
    } catch {
      setError('Tidak dapat terhubung ke server')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm mb-5">
        <p className="text-sm text-slate-400">Memuat keluarga...</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm mb-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-blue-900/50 mb-1">
            Akun keluarga
          </p>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Users size={18} className="text-blue-900" />
            Anggota terdaftar
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800"
        >
          <Plus size={12} />
          Tambah
        </button>
      </div>

      <ul className="space-y-2 mb-3">
        <li className="flex items-center justify-between gap-3 text-sm border-b border-slate-100 pb-2">
          <div>
            <p className="font-semibold text-slate-800">{selfName || 'Saya'}</p>
            <p className="text-xs text-slate-400">Diri sendiri · akun utama</p>
          </div>
        </li>
        {members.map((m) => (
          <li
            key={m.id}
            className="flex items-center justify-between gap-3 text-sm border-b border-slate-100 pb-2"
          >
            <div>
              <p className="font-semibold text-slate-800">{m.name}</p>
              <p className="text-xs text-slate-400">{m.relation}</p>
            </div>
            <button
              type="button"
              onClick={() => removeMember(m.id)}
              disabled={deletingId === m.id}
              className="text-slate-400 hover:text-rose-600 disabled:opacity-50"
              aria-label={`Hapus ${m.name}`}
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>

      {members.length === 0 && !open ? (
        <p className="text-xs text-slate-500 mb-2">
          Tambah anggota untuk booking janji atas nama keluarga.
        </p>
      ) : null}

      {open ? (
        <form onSubmit={addMember} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap"
            required
            minLength={2}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={relation}
            onChange={(e) => setRelation(e.target.value as (typeof FAMILY_RELATIONS)[number])}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
          >
            {FAMILY_RELATIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={saving || name.trim().length < 2}
            className="w-full text-xs font-bold bg-blue-900 text-white rounded-lg py-2 disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan anggota'}
          </button>
        </form>
      ) : null}

      {error ? <p className="text-xs text-rose-600 mt-2">{error}</p> : null}
    </div>
  )
}
