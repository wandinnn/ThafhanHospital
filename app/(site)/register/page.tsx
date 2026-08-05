'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import BrandLogo from '@/components/branding/BrandLogo'
import { loginHref, safeNextPath } from '@/lib/redirect'

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [bloodType, setBloodType] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [nextPath, setNextPath] = useState('/dashboard')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setNextPath(safeNextPath(params.get('next'), '/dashboard'))
  }, [])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, bloodType: bloodType || undefined }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Gagal daftar')
        return
      }
      router.push(nextPath)
      router.refresh()
    } catch {
      setError('Tidak dapat terhubung ke server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-slate-50 min-h-[70vh] flex items-center">
      <div className="max-w-md w-full mx-auto px-4 py-12">
        <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <BrandLogo
              size={42}
              className="rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-slate-100"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-900/60">
                Portal Pasien
              </p>
              <h1 className="text-xl font-black text-slate-900">Daftar</h1>
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Nama lengkap</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                Golongan darah (opsional)
              </label>
              <input
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value)}
                placeholder="O+"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400"
              />
            </div>

            {error ? <p className="text-sm text-rose-600">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 disabled:opacity-60 text-white text-sm font-bold px-5 py-3 rounded-full transition-colors"
            >
              {loading ? 'Memproses...' : 'Buat akun'} <ArrowRight size={14} />
            </button>
          </form>

          <p className="text-sm text-slate-500 mt-5 text-center">
            Sudah punya akun?{' '}
            <Link
              href={loginHref(nextPath !== '/dashboard' ? nextPath : undefined)}
              className="font-semibold text-blue-900 hover:text-blue-800"
            >
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
