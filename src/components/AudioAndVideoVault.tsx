import { Film, Mic, Pause, Play, Volume2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { AUDIO_CLIPS, VIDEO_CLIPS } from '../data/gnoseData'

const WAVEFORM_BARS = [24, 48, 72, 40, 88, 60, 32, 92, 54, 76, 36, 84, 62, 44, 70, 30, 64, 46]

export function AudioAndVideoVault() {
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handleToggleAudio = (id: string, src: string) => {
    if (activeAudioId === id && audioRef.current) {
      audioRef.current.pause()
      setActiveAudioId(null)
      return
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
    const audio = new Audio(src)
    audioRef.current = audio
    audio.onended = () => setActiveAudioId(null)
    void audio.play()
    setActiveAudioId(id)
  }

  return (
    <section className="wa-pattern border-b border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* AUDIO VAULT */}
        <div id="audios">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-[#25D366] uppercase">
                <Mic className="h-3.5 w-3.5" />
                CENTRAL DE PODCASTS DA GNOSE
              </span>
              <h2 className="mt-1 font-display text-4xl font-extrabold text-[#F7F3E9] uppercase sm:text-5xl">
                ÁUDIOS REAIS DO GRUPO
              </h2>
            </div>
            <p className="max-w-md font-mono text-xs text-[#8696A0] uppercase">
              8 ÁUDIOS ORIGINAIS EXTRAÍDOS DIRETO DO WHATSAPP — CLIQUE NO PLAY E AUMENTE O VOLUME
              (SE NÃO ESTIVER NO ESCRITÓRIO).
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {AUDIO_CLIPS.map((clip) => {
              const isPlaying = activeAudioId === clip.id
              return (
                <div
                  key={clip.id}
                  className={`rounded-2xl border p-4 transition-all ${
                    isPlaying
                      ? 'border-[#25D366] bg-[#005C4B]/40 shadow-[0_0_24px_rgba(37,211,102,0.18)]'
                      : 'border-white/10 bg-[#111B21]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {clip.avatar ? (
                        <img
                          src={clip.avatar}
                          alt={clip.sender}
                          className="h-11 w-11 shrink-0 rounded-full border-2 object-cover object-top"
                          style={{ borderColor: clip.accent }}
                        />
                      ) : (
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold text-[#0B141A]"
                          style={{ backgroundColor: clip.accent }}
                        >
                          {clip.initials}
                        </div>
                      )}
                      <div>
                        <div className="font-display text-base font-bold text-white">
                          {clip.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#8696A0]">
                          {clip.sender} • {clip.date}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs font-bold text-[#25D366]">
                      {clip.duration}
                    </span>
                  </div>

                  {/* WhatsApp Voice Note Bar */}
                  <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#18252D] px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={() => handleToggleAudio(clip.id, clip.src)}
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-[#0B141A] transition-transform hover:scale-105"
                      aria-label={isPlaying ? `Pausar ${clip.title}` : `Tocar ${clip.title}`}
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 fill-current pl-0.5" />
                      )}
                    </button>

                    <div className="flex flex-1 items-center gap-1">
                      {WAVEFORM_BARS.map((height, idx) => (
                        <span
                          key={idx}
                          className={`w-1.5 flex-1 rounded-full transition-all ${
                            isPlaying ? 'animate-pulse bg-[#25D366]' : 'bg-white/25'
                          }`}
                          style={{ height: `${Math.max(height * 0.28, 6)}px` }}
                        />
                      ))}
                    </div>

                    <Volume2
                      className={`h-4 w-4 shrink-0 ${
                        isPlaying ? 'text-[#25D366]' : 'text-white/30'
                      }`}
                    />
                  </div>

                  <p className="mt-2.5 font-mono text-[11px] text-[#E9EDEF]/65">{clip.context}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* VIDEO ARCHIVE */}
        <div id="videos" className="mt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-[#FFD60A] uppercase">
                <Film className="h-3.5 w-3.5" />
                CINE GNOSE • ACERVO AUDIOVISUAL
              </span>
              <h2 className="mt-1 font-display text-4xl font-extrabold text-[#F7F3E9] uppercase sm:text-5xl">
                VÍDEOS RECUPERADOS DO CHAT
              </h2>
            </div>
            <p className="max-w-md font-mono text-xs text-[#8696A0] uppercase">
              CLIPS CURTOS DIRETAMENTE DO HISTÓRICO RECENTE DA GNOSE.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VIDEO_CLIPS.map((vid) => (
              <div
                key={vid.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111B21]"
              >
                <div className="relative h-80 w-full overflow-hidden bg-black">
                  <video
                    src={vid.src}
                    controls
                    preload="metadata"
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#25D366] uppercase">
                    <span>{vid.sender}</span>
                    <span>{vid.duration}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">{vid.title}</h3>
                  <p className="mt-1 text-xs text-[#8696A0]">{vid.caption}</p>
                  <div className="mt-2 font-mono text-[10px] text-white/40">{vid.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
