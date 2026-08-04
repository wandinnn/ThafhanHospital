import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import InfoPageShell from '@/components/ui/InfoPageShell'
import { BRAND, HOSPITAL_BRANCHES, WHATSAPP_URL } from '@/lib/constants'

export default function ContactPage() {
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
            },
            {
              icon: <MessageCircle size={18} />,
              title: 'WhatsApp',
              value: '+62 813-2482-5060',
            },
            {
              icon: <Mail size={18} />,
              title: 'Email',
              value: 'hello@thafhanhospital.id',
            },
            {
              icon: <MapPin size={18} />,
              title: 'Kantor Pusat',
              value: HOSPITAL_BRANCHES[0],
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm"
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
            </div>
          ))}
        </div>

        <form className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 mb-2">Kirim Pesan</h2>
          <input
            type="text"
            placeholder="Nama lengkap"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
          />
          <textarea
            rows={5}
            placeholder="Pesan Anda"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm resize-none"
          />
          <button
            type="button"
            className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl py-3 text-sm transition-colors"
          >
            Kirim (UI saja — backend menyusul)
          </button>
        </form>
      </div>
    </InfoPageShell>
  )
}
