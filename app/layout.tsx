import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ThafhanHospital International | Layanan Kesehatan Premium',
  description:
    'ThafhanHospital International — Rumah sakit dengan cabang di Jakarta, Cikarang, dan Bandung. Cari dokter, buat janji, dan akses layanan kesehatan terbaik.',
  keywords: 'rumah sakit, dokter, medical check up, ThafhanHospital, healthcare Indonesia',
  openGraph: {
    title: 'ThafhanHospital International',
    description: 'Layanan Kesehatan Premium di Jakarta, Cikarang, dan Bandung',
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-slate-50 antialiased">
        {children}
      </body>
    </html>
  )
}
