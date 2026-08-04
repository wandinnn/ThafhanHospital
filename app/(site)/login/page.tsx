'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Activity, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('pasien@thafhan.test')
  const [password, setPassword] = useState('pasien123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
      router.push('/dashboard')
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
            <div className="w-9 h-9 bg-blue-900 rounded-lg flex items-center justify-center">
              <Activity size={18} className="text-white" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-900/60">
                Portal Pasien
              </p>
              <h1 className="text-xl font-black text-slate-900">Masuk</h1>
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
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
            <Link href="/register" className="font-semibold text-teal-600 hover:text-teal-500">
              Daftar
            </Link>
          </p>
          <p className="text-[11px] text-slate-400 mt-3 text-center">
            Demo: pasien@thafhan.test / pasien123
          </p>
        </div>
      </div>
    </div>
  )
}
