import { Bot, Expand, ExternalLink, Mic, Moon, Pause, Play, Sticker, Sun, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { GNOSE_MEMBERS } from '../data/gnoseData'

export function MembersDossier() {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; name: string } | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const toggleAudio = (memberId: string, src: string) => {
    if (playingId === memberId && audioRef.current) {
      audioRef.current.pause()
      setPlayingId(null)
      return
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
    const audio = new Audio(src)
    audioRef.current = audio
    audio.onended = () => setPlayingId(null)
    void audio.play()
    setPlayingId(memberId)
  }

  return (
    <section
      id="participantes"
      className="border-b border-white/10 bg-[#F7F3E9] py-16 text-[#111B21] md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#111B21] pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#008069] uppercase">
              ARQUIVO CONFIDENCIAL • 7 INTEGRANTES
            </span>
            <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-[#111B21] uppercase sm:text-5xl">
              O CURRÍCULO DA GNOSE
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs text-[#111B21]/70 uppercase">
            FOTOS REAIS DO ROLO DA CÂMERA + DADOS EXTRAÍDOS DO WHATSAPP — CLIQUE EM QUALQUER FOTO
            PARA AMPLIAR.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {GNOSE_MEMBERS.map((member) => {
            const isPlaying = playingId === member.id
            return (
              <article
                key={member.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#111B21] bg-white shadow-[8px_8px_0px_#111B21] transition-transform hover:-translate-y-0.5"
              >
                <div>
                  {/* LARGE PROMINENT PHOTO HEADER */}
                  {member.avatar ? (
                    <button
                      type="button"
                      onClick={() => setZoomedPhoto({ src: member.avatar!, name: member.name })}
                      className="group relative block h-80 w-full cursor-zoom-in overflow-hidden border-b-2 border-[#111B21] bg-[#0B141A] sm:h-96"
                      aria-label={`Ampliar foto de ${member.name}`}
                    >
                      <img
                        src={member.avatar}
                        alt={`Foto de ${member.name}`}
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          member.avatarPosition ?? 'object-top'
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      <span
                        className="absolute top-4 left-4 rounded-full border-2 border-[#111B21] px-3 py-1 font-mono text-[11px] font-extrabold text-[#111B21] uppercase shadow-[2px_2px_0px_#111B21]"
                        style={{ backgroundColor: member.accent }}
                      >
                        {member.nickname} • {member.sharePercent}% DO GRUPO
                      </span>
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/70 px-3 py-1 font-mono text-[10px] font-bold text-white uppercase backdrop-blur-sm">
                        <Expand className="h-3 w-3" />
                        Ampliar
                      </span>
                      <div className="absolute inset-x-5 bottom-4 flex items-end justify-between text-left text-white">
                        <div>
                          <h3 className="font-display text-3xl font-extrabold drop-shadow-sm sm:text-4xl">
                            {member.name}
                          </h3>
                          <div className="font-mono text-[11px] font-semibold text-white/85 uppercase">
                            TAG NO GRUPO: “{member.groupTag}”
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-display text-2xl font-extrabold text-[#FFD60A] sm:text-3xl">
                            {member.totalMessages.toLocaleString('pt-BR')}
                          </div>
                          <div className="font-mono text-[10px] font-bold text-white/80 uppercase">
                            mensagens
                          </div>
                        </div>
                      </div>
                    </button>
                  ) : (
                    <div className="relative flex h-80 w-full flex-col items-center justify-center border-b-2 border-[#111B21] bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#0B141A] p-6 text-center text-white sm:h-96">
                      <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-[#A78BFA] bg-[#A78BFA]/20 shadow-[0_0_40px_rgba(167,139,250,0.35)]">
                        <Bot className="h-12 w-12 text-[#A78BFA]" />
                      </div>
                      <h3 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                        {member.name}
                      </h3>
                      <div className="mt-1 font-mono text-xs text-[#A78BFA] uppercase">
                        “{member.groupTag}” • {member.totalMessages.toLocaleString('pt-BR')} MSGS
                      </div>
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    {/* Share Progress Bar */}
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#111B21]/10">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(member.sharePercent * 2.2, 6)}%`,
                          backgroundColor: member.accent,
                        }}
                      />
                    </div>

                    <div className="mt-4 font-display text-lg font-extrabold text-[#111B21]">
                      {member.roleTitle}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#111B21]/80">{member.bio}</p>

                    {/* Stats Mini Grid */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      <div className="rounded-xl border border-[#111B21]/15 bg-[#F7F3E9] p-2.5">
                        <div className="flex items-center gap-1 font-mono text-[10px] text-[#111B21]/60 uppercase">
                          <Sticker className="h-3 w-3" /> Figurinhas
                        </div>
                        <div className="mt-0.5 font-display text-lg font-extrabold">
                          {member.stickers.toLocaleString('pt-BR')}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#111B21]/15 bg-[#F7F3E9] p-2.5">
                        <div className="flex items-center gap-1 font-mono text-[10px] text-[#111B21]/60 uppercase">
                          <Mic className="h-3 w-3" /> Áudios
                        </div>
                        <div className="mt-0.5 font-display text-lg font-extrabold">
                          {member.audios}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#111B21]/15 bg-[#F7F3E9] p-2.5">
                        <div className="flex items-center gap-1 font-mono text-[10px] text-[#111B21]/60 uppercase">
                          <Sun className="h-3 w-3" /> Expediente
                        </div>
                        <div className="mt-0.5 font-display text-lg font-extrabold">
                          {member.expedientePercent}%
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#111B21]/15 bg-[#F7F3E9] p-2.5">
                        <div className="flex items-center gap-1 font-mono text-[10px] text-[#111B21]/60 uppercase">
                          <Moon className="h-3 w-3" /> Madrugada
                        </div>
                        <div className="mt-0.5 font-display text-lg font-extrabold">
                          {member.madrugadaCount}
                        </div>
                      </div>
                    </div>

                    {/* Bullet Highlights */}
                    <ul className="mt-4 space-y-1.5 text-xs text-[#111B21]/80">
                      {member.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111B21]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Quote + Real Voice Note / Movie Link */}
                <div className="space-y-3 border-t border-[#111B21]/15 bg-[#FAF8F4] px-6 py-5 sm:px-7">
                  <div className="rounded-xl bg-[#111B21] px-4 py-3 font-mono text-xs text-[#F7F3E9]">
                    <span className="text-[#25D366]">PÉROLA REAL:</span> {member.signatureQuote}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {member.audioSample && (
                      <button
                        type="button"
                        onClick={() => toggleAudio(member.id, member.audioSample!.src)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#111B21] bg-[#25D366] px-4 py-1.5 font-mono text-[11px] font-extrabold text-[#111B21] uppercase transition-colors hover:bg-[#1EB958]"
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="h-3.5 w-3.5 fill-current" />
                        )}
                        {isPlaying
                          ? 'Pausar Áudio'
                          : `${member.audioSample.label} (${member.audioSample.duration})`}
                      </button>
                    )}

                    {member.movieLink && (
                      <a
                        href={member.movieLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111B21] bg-[#FFD60A] px-3.5 py-1.5 font-mono text-[11px] font-extrabold text-[#111B21] uppercase hover:bg-[#f5cb00]"
                      >
                        Estrela de O Homem Que Odeia o Trabalho
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Full-Screen Photo Lightbox */}
      {zoomedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedPhoto(null)}
        >
          <div
            className="relative flex max-h-[92vh] max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <span className="font-display text-lg font-extrabold">{zoomedPhoto.name}</span>
              <button
                type="button"
                onClick={() => setZoomedPhoto(null)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black text-white hover:bg-[#25D366] hover:text-black"
                aria-label="Fechar foto"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={zoomedPhoto.src}
              alt={zoomedPhoto.name}
              className="max-h-[82vh] w-auto rounded-2xl border-2 border-white/20 object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  )
}
