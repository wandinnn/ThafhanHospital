'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import BrandLogo from '@/components/branding/BrandLogo'
import { registerHref, safeNextPath } from '@/lib/redirect'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Gagal masuk')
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
              <h1 className="text-xl font-black text-slate-900">Masuk</h1>
            </div>
          </div>

          {nextPath !== '/dashboard' ? (
            <p className="text-xs text-slate-500 mb-4 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
              Setelah masuk, Anda akan kembali ke halaman sebelumnya.
            </p>
          ) : null}

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                autoComplete="email"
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
                placeholder="Masukkan password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                required
              />
            </div>

            {error ? <p className="text-sm text-rose-600">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-bold px-5 py-3 rounded-full transition-colors"
            >
              {loading ? 'Memproses...' : 'Masuk'} <ArrowRight size={14} />
            </button>
          </form>

          <p className="text-sm text-slate-500 mt-5 text-center">
            Belum punya akun?{' '}
            <Link
              href={registerHref(nextPath !== '/dashboard' ? nextPath : undefined)}
              className="font-semibold text-teal-600 hover:text-teal-500"
            >
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
