export default function DemoDataBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 leading-relaxed">
      <span className="font-bold">Contoh data ilustrasi.</span>{' '}
      {children ||
        'Grafik dan skor wellness di bawah bukan hasil pengukuran nyata dari rekam medis Anda.'}
    </div>
  )
}
