'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  MessageCircle,
  Phone,
  ArrowRight,
  Microscope,
  GraduationCap,
  HeartPulse,
  Globe2,
} from 'lucide-react'
import BrandLogo from '@/components/branding/BrandLogo'
import { BRAND, SOCIAL, WHATSAPP_URL } from '@/lib/constants'
import { footerColumns } from '@/data/navigation'

const affiliates = [
  {
    name: 'Thafhan Medical Research Center',
    icon: Microscope,
    iconClass: 'bg-blue-100 text-blue-700',
    textClass: 'text-blue-800',
  },
  {
    name: 'Thafhan Education Group',
    icon: GraduationCap,
    iconClass: 'bg-violet-100 text-violet-700',
    textClass: 'text-violet-800',
  },
  {
    name: 'Thafhan Wellness Foundation',
    icon: HeartPulse,
    iconClass: 'bg-emerald-100 text-emerald-700',
    textClass: 'text-emerald-800',
  },
  {
    name: 'Thafhan Global Partners',
    icon: Globe2,
    iconClass: 'bg-amber-100 text-amber-700',
    textClass: 'text-amber-800',
  },
] as const

const socialLinks = [
  {
    name: 'WhatsApp',
    href: WHATSAPP_URL,
    image: '/social/whatsapp.png',
  },
  {
    name: 'Instagram',
    href: SOCIAL.instagram,
    image: '/social/instagram.png',
  },
  {
    name: 'Facebook',
    href: SOCIAL.facebook,
    image: '/social/facebook.png',
  },
  {
    name: 'YouTube',
    href: SOCIAL.youtube,
    image: '/social/youtube.png',
  },
] as const

export default function Footer() {
  return (
    <>
      <div className="bg-white border-y border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
            Afiliasi & Jaringan Korporasi
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {affiliates.map((affiliate) => {
              const Icon = affiliate.icon
              return (
              <div
                key={affiliate.name}
                className="flex items-center gap-2.5 opacity-75 hover:opacity-100 transition-all hover:-translate-y-0.5"
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${affiliate.iconClass}`}
                >
                  <Icon size={17} strokeWidth={2.2} />
                </div>
                <span className={`text-sm font-bold tracking-tight ${affiliate.textClass}`}>
                  {affiliate.name}
                </span>
              </div>
              )
            })}
          </div>
        </div>
      </div>

      <footer className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <BrandLogo
                  size={42}
                  className="rounded-xl bg-white/95 p-0.5 shadow-lg ring-1 ring-white/20"
                />
                <span className="brand-wordmark text-lg">
                  Thafhan<span className="text-teal-400">Hospital</span>
                </span>
              </div>
              <p className="text-xs text-blue-200 leading-relaxed mb-4">
                Rumah Sakit bertaraf Internasional dengan komitmen pelayanan kesehatan terbaik di
                Indonesia.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-blue-200">
                <Phone size={12} />
                <span>
                  Hotline: <strong className="text-white">{BRAND.hotline}</strong>
                </span>
              </div>
            </div>

            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-1 group"
                      >
                        <ArrowRight
                          size={11}
                          className="opacity-0 group-hover:opacity-100 transition-all -ml-3 group-hover:ml-0"
                        />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white mb-5">
                Ayo Terhubung dengan Kami
              </h4>
              <div className="flex flex-col space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    <Image
                      src={social.image}
                      alt={`Logo ${social.name}`}
                      width={32}
                      height={32}
                      className="h-8 w-8 flex-shrink-0 rounded-lg bg-white object-contain shadow-sm"
                    />
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-950 py-5 px-4 lg:px-10 text-xs flex flex-col md:flex-row justify-between items-center text-slate-300 gap-3">
          <span>© Copyright 2026, {BRAND.legalName}. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/faq" className="hover:text-white transition-colors">
              Syarat dan Ketentuan
            </Link>
            <span>•</span>
            <Link href="/faq" className="hover:text-white transition-colors">
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-6 right-6 z-50">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="bg-blue-950 text-white rounded-xl shadow-2xl border border-blue-800 flex items-center px-4 py-3 gap-2 cursor-pointer transition-transform hover:scale-105 hover:bg-blue-900"
        >
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <MessageCircle size={13} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold">Let&apos;s Chat!</span>
        </a>
      </div>
    </>
  )
}
