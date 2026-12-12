import { Flame, MessageCircle, Mic, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { HERO_METRICS, TICKER_ITEMS } from '../data/gnoseData'

const NAV_ITEMS = [
  { href: '#participantes', label: 'Dossiê' },
  { href: '#audios', label: 'Áudios Reais' },
  { href: '#videos', label: 'Vídeos' },
  { href: '#sagas', label: 'Sagas & Gráfico' },
  { href: '#premios', label: 'Prêmios' },
  { href: '#quiz', label: 'Quiz' },
]

export function NavbarHero() {
  const ticker = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <>
      {/* Sticky WhatsApp-Inspired Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111B21]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#topo" className="flex items-center gap-3">
            <img
              src="/favicon.svg"
              alt="Ícone oficial do grupo Gnose"
              className="h-10 w-10 shrink-0 rounded-xl object-cover"
            />
            <div className="leading-tight">
              <div className="font-display text-base font-extrabold tracking-tight text-[#F7F3E9]">
                GNOSE <span className="text-[#25D366]">• 25 ANOS</span>
              </div>
              <div className="font-mono text-[10px] text-[#8696A0]">
                A Mizeravi, G Quiroga, Rofael Vorgas, Finsfinto, Mano, Dani Boy, Meta AI
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação Gnose">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-xs font-semibold tracking-wider text-[#E9EDEF]/80 uppercase transition-colors hover:text-[#25D366]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#audios"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 font-mono text-xs font-bold whitespace-nowrap text-[#0B141A] uppercase transition-transform hover:scale-105"
          >
            <Mic className="h-3.5 w-3.5" />
            Ouvir Áudios
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="topo" className="wa-pattern relative overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3.5 py-1 font-mono text-xs font-bold tracking-wider text-[#25D366] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              ARQUIVO HISTÓRICO COMPLETO • DESDE 04/12/2015
            </div>

            <h1 className="mt-5 font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-[#F7F3E9] sm:text-6xl md:text-7xl">
              25 ANOS DE AMIZADE.{' '}
              <span className="text-[#25D366]">220.179 MENSAGENS</span> DE PURO CAOS.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9EDEF]/80 sm:text-lg">
              Analisamos o histórico completo do grupo <strong className="text-white">Gnose</strong>{' '}
              desde sua criação em <strong className="text-white">04 de dezembro de 2015</strong>:
              quem realmente manda no grupo, os 771 áudios do Rafa, as 3.229 imagens geradas pelo{' '}
              <span className="font-semibold text-[#A78BFA]">Meta AI</span> e o lendário dia das
              1.937 mensagens.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#participantes"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFD60A] px-6 py-3.5 font-mono text-xs font-extrabold tracking-wider text-[#0B141A] uppercase shadow-[0_6px_24px_rgba(255,214,10,0.22)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Abrir Dossiê da Turma
              </a>
              <a
                href="#quiz"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#18252D] px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <Flame className="h-4 w-4 text-[#FF4D4D]" />
                Jogar “Quem Mandou Essa?”
              </a>
            </div>
          </motion.div>

          {/* 5 Big Stat Cards */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {HERO_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/10 bg-[#111B21]/90 p-5 backdrop-blur-sm"
              >
                <div className="font-display text-3xl font-extrabold text-[#25D366] sm:text-4xl">
                  {m.value}
                </div>
                <div className="mt-1.5 font-mono text-[11px] leading-snug text-[#8696A0] uppercase">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scrolling Ticker */}
        <div className="overflow-hidden border-t border-white/10 bg-[#FFD60A] py-2.5 text-[#0B141A]">
          <div className="animate-gnose-marquee flex items-center gap-8">
            {ticker.map((item, i) => (
              <div key={i} className="flex shrink-0 items-center gap-4">
                <span className="font-mono text-xs font-extrabold tracking-wider uppercase">
                  {item}
                </span>
                <span className="text-[#0B141A]/40">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
