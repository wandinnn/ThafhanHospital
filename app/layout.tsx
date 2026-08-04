import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ThafhanHospital International | Layanan Kesehatan Premium',
  description:
    'ThafhanHospital International — Rumah sakit bertaraf internasional dengan 41+ cabang di seluruh Indonesia. Cari dokter, buat janji, dan akses layanan kesehatan terbaik.',
  keywords: 'rumah sakit, dokter, medical check up, ThafhanHospital, healthcare Indonesia',
  openGraph: {
    title: 'ThafhanHospital International',
    description: 'Layanan Kesehatan Premium di Seluruh Indonesia',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 antialiased">{children}</body>
    </html>
  )
}
