'use client'

import { FormEvent, useState } from 'react'
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { BRAND, HOSPITAL_BRANCHES, WHATSAPP_URL } from '@/lib/constants'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSent(true)
  }

  return (
    <InfoPageShell
      eyebrow="Hubungi Kami"
      title="Pusat Informasi & Bantuan"
      description="Tim kami siap membantu kebutuhan janji temu, informasi layanan, donor darah, dan pertanyaan umum pasien."
      ctaHref={WHATSAPP_URL}
      ctaLabel="Chat WhatsApp"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {[
            {
              icon: <Phone size={18} />,
              title: 'Hotline 24/7',
              value: BRAND.hotline,
              href: 'tel:1500911',
            },
            {
              icon: <MessageCircle size={18} />,
              title: 'WhatsApp',
              value: '+62 813-2482-5060',
              href: WHATSAPP_URL,
            },
            {
              icon: <Mail size={18} />,
              title: 'Email',
              value: 'hello@thafhanhospital.id',
              href: 'mailto:hello@thafhanhospital.id',
            },
            {
              icon: <MapPin size={18} />,
              title: 'Cabang utama',
              value: HOSPITAL_BRANCHES.join(' · '),
              href: '/hospitals',
            },
          ].map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              className="bg-white border border-slate-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:border-blue-200 transition-colors block"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {item.title}
                </p>
                <p className="font-semibold text-slate-900">{item.value}</p>
              </div>
            </a>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4"
        >
          <h2 className="text-lg font-bold text-slate-900 mb-2">Kirim Pesan</h2>
          {sent ? (
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5 text-center">
              <CheckCircle2 className="mx-auto text-emerald-500 mb-3" size={28} />
              <p className="font-bold text-slate-900 mb-1">Pesan tercatat (demo FE)</p>
              <p className="text-sm text-slate-500 mb-4">
                Pengiriman sungguhan aktif setelah backend. Sementara hubungi kami via WhatsApp.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-4 py-2.5 rounded-full"
              >
                <MessageCircle size={14} />
                Lanjut via WhatsApp
              </a>
            </div>
          ) : (
            <>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Pesan Anda"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm resize-none"
              />
              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl py-3 text-sm transition-colors"
              >
                Kirim pesan
              </button>
              <p className="text-xs text-slate-400 text-center">
                Form demo FE — penyimpanan server menyusul bersama backend.
              </p>
            </>
          )}
        </form>
      </div>
    </InfoPageShell>
  )
}
