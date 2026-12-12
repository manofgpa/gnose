import { BarChart3, Flame, Trophy } from 'lucide-react'
import { GNOSE_AWARDS, LORE_SAGAS, YEARLY_VOLUME } from '../data/gnoseData'

export function LoreTimelineAndAwards() {
  const maxYearly = Math.max(...YEARLY_VOLUME.map((m) => m.count))

  return (
    <>
      {/* TIMELINE + SAGAS */}
      <section id="sagas" className="border-b border-white/10 bg-[#111B21] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Yearly Activity Bar Chart */}
          <div className="rounded-3xl border border-white/10 bg-[#0B141A] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-[#25D366] uppercase">
                  <BarChart3 className="h-3.5 w-3.5" />
                  SISMÓGRAFO HISTÓRICO (2015–2026)
                </span>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-white uppercase sm:text-4xl">
                  VOLUME ANUAL DE MENSAGENS
                </h2>
              </div>
              <div className="rounded-xl border border-[#FFD60A]/40 bg-[#FFD60A]/10 px-3.5 py-2 font-mono text-xs font-bold text-[#FFD60A]">
                ANO RECORDE: 2025 (83.078 MSGS) • DIA RECORDE: 26/10/2024 (1.937 MSGS!)
              </div>
            </div>

            <div className="mt-8 grid grid-cols-7 gap-3 sm:gap-5">
              {YEARLY_VOLUME.map((item) => {
                const pct = Math.round((item.count / maxYearly) * 100)
                const isPeak = item.count === maxYearly
                return (
                  <div key={item.year} className="group flex flex-col items-center">
                    <div className="mb-1.5 font-mono text-[10px] font-bold text-white/80 sm:text-xs">
                      {item.count.toLocaleString('pt-BR')}
                    </div>
                    <div className="flex h-44 w-full items-end rounded-xl bg-white/5 p-1.5">
                      <div
                        className={`w-full rounded-lg transition-all ${
                          isPeak
                            ? 'bg-[#FFD60A] shadow-[0_0_20px_rgba(255,214,10,0.45)]'
                            : 'bg-[#25D366]/80 group-hover:bg-[#25D366]'
                        }`}
                        style={{ height: `${Math.max(pct, 6)}%` }}
                        title={item.note || `${item.label}: ${item.count} msgs`}
                      />
                    </div>
                    <div className="mt-2 font-mono text-xs font-bold text-[#E9EDEF]">
                      {item.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 4 Major Lore Sagas */}
          <div className="mt-16">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-[#FF4D4D] uppercase">
                <Flame className="h-3.5 w-3.5" />
                ANTOLOGIA DO GRUPO
              </span>
              <h2 className="mt-1 font-display text-4xl font-extrabold text-white uppercase sm:text-5xl">
                AS GRANDES SAGAS DA TEMPORADA
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {LORE_SAGAS.map((saga) => (
                <article
                  key={saga.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#18252D] p-6"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold tracking-widest text-[#FFD60A] uppercase">
                      {saga.tag}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                      {saga.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#E9EDEF]/75">
                      {saga.summary}
                    </p>
                  </div>

                  {/* Authentic WhatsApp Quote Bubbles */}
                  <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                    {saga.realQuotes.map((q, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl px-3.5 py-2.5 text-xs ${
                          q.sender === 'Meta AI'
                            ? 'border border-[#A78BFA]/30 bg-[#A78BFA]/15 text-[#F7F3E9]'
                            : 'bg-[#0B141A] text-[#E9EDEF]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span
                            className={`font-bold ${
                              q.sender === 'Meta AI' ? 'text-[#A78BFA]' : 'text-[#25D366]'
                            }`}
                          >
                            {q.sender}
                          </span>
                          <span className="text-white/40">{q.date}</span>
                        </div>
                        <div className="mt-1 break-words leading-relaxed">{q.text}</div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GNOSE AWARDS */}
      <section id="premios" className="border-b border-white/10 bg-[#F7F3E9] py-16 text-[#111B21] md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111B21] bg-[#FFD60A] px-3.5 py-1 font-mono text-xs font-extrabold uppercase">
              <Trophy className="h-3.5 w-3.5" />
              CERIMÔNIA OFICIAL DE PREMIAÇÃO
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase sm:text-5xl">
              GNOSE AWARDS 2026
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {GNOSE_AWARDS.map((award) => (
              <div
                key={award.trophy}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#111B21] bg-white p-5 shadow-[5px_5px_0px_#111B21]"
              >
                <div>
                  <div className="font-display text-lg font-extrabold text-[#111B21]">
                    {award.trophy}
                  </div>
                  <div
                    className="mt-2 inline-block rounded-md border border-[#111B21] px-2.5 py-0.5 font-display text-xl font-extrabold text-[#111B21]"
                    style={{ backgroundColor: award.accent }}
                  >
                    {award.winner}
                  </div>
                  <div className="mt-2 font-mono text-[11px] font-bold text-[#008069] uppercase">
                    {award.metric}
                  </div>
                </div>
                <p className="mt-4 border-t border-[#111B21]/15 pt-3 text-xs leading-relaxed text-[#111B21]/75">
                  {award.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
