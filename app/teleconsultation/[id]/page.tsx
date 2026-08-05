'use client'

import { useState, useEffect, useRef } from 'react'
import {
  AlertTriangle,
  Mic,
  MicOff,
  Video,
  VideoOff,
  ScreenShare,
  PhoneOff,
  Send,
  User,
} from 'lucide-react'
import BrandLogo from '@/components/branding/BrandLogo'

// ─── Types ────────────────────────────────────────────────────────────────────
type ConsultationStage = 'waiting_room' | 'live_video'

interface ChatMessage {
  id: string
  sender: 'doctor' | 'patient'
  text: string
}

interface PageProps {
  params: { id: string }
}

// ─── Constants ─────────────────────────────────────────────────────────────────
const DOCTOR_NAME = 'dr. Diva Nur Aulia'
const DOCTOR_SPECIALTY = 'Dokter Umum'

const INITIAL_CHAT: ChatMessage[] = [
  { id: 'c1', sender: 'doctor', text: 'Halo, selamat siang. Bisa dengar suara saya? Silakan jelaskan keluhan terbarunya...' },
  { id: 'c2', sender: 'patient', text: 'Selamat siang dokter, saya bisa mendengar dengan jelas.' },
  { id: 'c3', sender: 'doctor', text: 'Baik, mohon ceritakan gejala yang Anda rasakan dalam beberapa hari terakhir.' },
]

// ─── Main Component ────────────────────────────────────────────────────────────
export default function TeleconsultationPage({ params }: PageProps) {
  const [consultationStage, setConsultationStage] = useState<ConsultationStage>('waiting_room')
  const [queuePosition, setQueuePosition] = useState<number>(3)
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState<number>(15)
  const [meetingUrl, setMeetingUrl] = useState<string | null>(null)
  const [bookingCode, setBookingCode] = useState<string | null>(null)

  // Media control toggles
  const [micOn, setMicOn] = useState<boolean>(true)
  const [videoOn, setVideoOn] = useState<boolean>(true)
  const [screenShareOn, setScreenShareOn] = useState<boolean>(false)

  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT)
  const [chatInput, setChatInput] = useState<string>('')

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const paramsQs = new URLSearchParams(window.location.search)
    const meeting = paramsQs.get('meeting')
    const code = paramsQs.get('code')
    if (meeting) setMeetingUrl(meeting)
    if (code) setBookingCode(code)
  }, [])

  // ─── Waiting Room Queue Simulation ──────────────────────────────────────────
  useEffect(() => {
    if (consultationStage !== 'waiting_room') return

    intervalRef.current = setInterval(() => {
      setQueuePosition((prevQueue) => {
        const nextQueue = prevQueue - 1

        if (nextQueue <= 0) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
          setConsultationStage('live_video')
          return 0
        }
        return nextQueue
      })

      setEstimatedTimeRemaining((prevTime) => Math.max(0, prevTime - 5))
    }, 5000)

    // Cleanup to prevent memory leaks
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [consultationStage])

  // ─── Chat Handlers ───────────────────────────────────────────────────────────
  const handleSendMessage = () => {
    if (!chatInput.trim()) return
    const newMessage: ChatMessage = {
      id: `c${Date.now()}`,
      sender: 'patient',
      text: chatInput.trim(),
    }
    setChatMessages((prev) => [...prev, newMessage])
    setChatInput('')
  }

  const handleEndCall = () => {
    setConsultationStage('waiting_room')
    setQueuePosition(3)
    setEstimatedTimeRemaining(15)
  }

  // Progress bar percentage (3 -> 0)
  const progressPct = ((3 - queuePosition) / 3) * 100

  // ═══════════════════════════════════════════════════════════════════════════
  // STAGE A: WAITING ROOM
  // ═══════════════════════════════════════════════════════════════════════════
  if (consultationStage === 'waiting_room') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full p-8 rounded-3xl border border-slate-100 shadow-xl text-center bg-white">

          {/* Header */}
          <h1 className="text-2xl md:text-3xl font-black text-blue-900 mb-2">
            Ruang Tunggu Antrean Telekonsultasi Digital
          </h1>
          <p className="text-sm text-slate-500 mb-8">
            ID Janji Temu:{' '}
            <span className="font-mono font-bold text-slate-700">
              {bookingCode ? bookingCode : `#${params.id}`}
            </span>
            <br />
            Konsultasi dengan <span className="font-bold text-slate-700">{DOCTOR_NAME}</span>
          </p>

          {meetingUrl ? (
            <div className="mb-6 rounded-2xl border border-teal-100 bg-teal-50 p-4 text-left">
              <p className="text-xs font-bold text-teal-800 mb-2">
                Link ruang video (tanpa WebRTC production)
              </p>
              <a
                href={meetingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white text-sm font-bold px-4 py-2.5 rounded-full transition-colors"
              >
                <Video size={15} /> Buka ruang Jitsi
              </a>
              <p className="text-[11px] text-teal-700/80 mt-2 break-all">{meetingUrl}</p>
            </div>
          ) : null}

          {/* Live Status Counter */}
          <div className="relative inline-flex items-center justify-center mb-6">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
            <span className="ml-3 text-xs font-bold uppercase tracking-widest text-emerald-600">
              Sesi Aktif
            </span>
          </div>

          {/* Queue Number Display */}
          <div className="mb-6">
            <p className="text-sm text-slate-500 mb-2">Nomor Antrean Anda saat ini:</p>
            <p className="text-6xl font-black text-blue-900 mb-4">{queuePosition}</p>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-xs text-slate-400">
              Estimasi waktu tunggu: <strong className="text-slate-600">{estimatedTimeRemaining} menit</strong>
            </p>
          </div>

          {/* Alert Box */}
          <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-4 text-left flex items-start gap-3">
            <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs font-medium text-amber-800 leading-relaxed">
              Mohon tidak menutup halaman browser ini. Anda akan otomatis tersambung ke ruang
              konsultasi video dokter saat antrean Anda mencapai angka 0.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // STAGE B: LIVE VIDEO CONFERENCE
  // ═══════════════════════════════════════════════════════════════════════════
  return (
    <div className="w-full min-h-screen text-white p-4 md:p-6 relative flex flex-col" style={{ backgroundColor: '#0F172A' }}>

      {/* ─── Header bar ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BrandLogo size={30} className="rounded-lg bg-white/95 p-0.5" />
          <span className="text-sm font-black">ThafhanHospital Telekonsultasi</span>
        </div>
        <span className="text-xs font-mono text-slate-400">Sesi #{params.id}</span>
      </div>

      {/* ─── Main Split View ─────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">

        {/* Left: Video Feeds Area (75%) */}
        <div className="lg:w-3/4 relative rounded-2xl overflow-hidden bg-slate-800 min-h-[400px] flex items-center justify-center">

          {/* Large Screen — Doctor Feed Placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 flex items-center justify-center">
            <div className="w-28 h-28 bg-slate-600 rounded-full flex items-center justify-center">
              <User size={48} className="text-slate-300" />
            </div>
          </div>

          {/* Doctor Identity Overlay */}
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm rounded-xl px-4 py-2.5">
            <p className="text-sm font-bold text-white">{DOCTOR_NAME}</p>
            <p className="text-xs text-teal-300">[{DOCTOR_SPECIALTY}] - LIVE</p>
          </div>

          {/* Small Floating PiP View — Patient */}
          <div className="w-48 h-36 bg-slate-800 rounded-xl border-2 border-teal-400 overflow-hidden shadow-2xl absolute bottom-4 right-4 z-10 animate-scaleIn flex items-center justify-center">
            {videoOn ? (
              <div className="w-full h-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center">
                <User size={32} className="text-slate-300" />
              </div>
            ) : (
              <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                <VideoOff size={24} className="text-slate-500" />
              </div>
            )}
            <span className="absolute bottom-1.5 left-1.5 bg-black/60 text-xs font-bold px-2 py-0.5 rounded-md">
              Anda (Pasien) - LIVE
            </span>
          </div>

          {/* ─── Bottom-Center Media Control Toolbar ─────────────────── */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/50 backdrop-blur-md rounded-full px-5 py-3 z-20">
            <button
              onClick={() => setMicOn((v) => !v)}
              className={`p-3 rounded-full transition-all ${
                micOn ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-red-500/80 text-white'
              }`}
              aria-label="Toggle microphone"
            >
              {micOn ? <Mic size={18} /> : <MicOff size={18} />}
            </button>
            <button
              onClick={() => setVideoOn((v) => !v)}
              className={`p-3 rounded-full transition-all ${
                videoOn ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-red-500/80 text-white'
              }`}
              aria-label="Toggle video"
            >
              {videoOn ? <Video size={18} /> : <VideoOff size={18} />}
            </button>
            <button
              onClick={() => setScreenShareOn((v) => !v)}
              className={`p-3 rounded-full transition-all ${
                screenShareOn ? 'bg-teal-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              aria-label="Toggle screen share"
            >
              <ScreenShare size={18} />
            </button>
            <button
              onClick={handleEndCall}
              className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
              aria-label="End call"
            >
              <PhoneOff size={18} />
            </button>
          </div>
        </div>

        {/* Right: Chat Sidebar (25%) */}
        <div className="lg:w-1/4 bg-slate-900 border-l border-slate-800 rounded-2xl h-full p-4 flex flex-col justify-between text-slate-200 text-sm min-h-[400px]">

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
            <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
              Riwayat Konsultasi
            </p>
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    msg.sender === 'patient'
                      ? 'bg-teal-500 text-white'
                      : 'bg-slate-800 text-slate-200'
                  }`}
                >
                  {msg.sender === 'doctor' && (
                    <p className="text-xs font-bold text-teal-300 mb-1">Dokter</p>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage()
              }}
              placeholder="Ketik pesan balasan konsultasi..."
              className="flex-1 bg-slate-800 border border-slate-700 rounded-full px-4 py-2 text-xs text-white placeholder-slate-500 focus:border-teal-400 transition-colors"
            />
            <button
              onClick={handleSendMessage}
              className="bg-teal-500 hover:bg-teal-600 text-white p-2.5 rounded-full transition-colors flex-shrink-0"
              aria-label="Send message"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Scale-in animation keyframes (scoped) */}
      <style jsx>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.85);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.35s ease-out;
        }
      `}</style>
    </div>
  )
}