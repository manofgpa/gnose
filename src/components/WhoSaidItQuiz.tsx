import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react'
import { useState } from 'react'
import { QUIZ_QUESTIONS } from '../data/gnoseData'

export function WhoSaidItQuiz() {
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = QUIZ_QUESTIONS[idx]

  const handleSelect = (option: string) => {
    if (selected) return
    setSelected(option)
    if (option === current.answer) {
      setScore((s) => s + 1)
    }
  }

  const handleNext = () => {
    if (idx + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true)
    } else {
      setIdx((i) => i + 1)
      setSelected(null)
    }
  }

  const handleRestart = () => {
    setIdx(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <>
      <section id="quiz" className="wa-pattern border-b border-white/10 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3.5 py-1 font-mono text-xs font-bold text-[#25D366] uppercase">
              <HelpCircle className="h-3.5 w-3.5" />
              TESTE DE CONHECIMENTO GNOSE
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold text-white uppercase sm:text-5xl">
              QUEM MANDOU ESSA PÉROLA?
            </h2>
            <p className="mt-2 text-sm text-[#8696A0]">
              5 mensagens 100% reais tiradas do histórico. Vamos ver se você conhece seus amigos de
              25 anos.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-white/15 bg-[#111B21] p-6 shadow-2xl sm:p-8">
            {finished ? (
              <div className="py-6 text-center">
                <div className="font-mono text-xs font-bold tracking-widest text-[#25D366] uppercase">
                  RESULTADO FINAL
                </div>
                <div className="mt-2 font-display text-5xl font-extrabold text-[#FFD60A]">
                  {score} / {QUIZ_QUESTIONS.length}
                </div>
                <p className="mx-auto mt-3 max-w-md text-sm text-[#E9EDEF]/80">
                  {score >= 4
                    ? 'Lenda viva da Gnose! Você definitivamente lê o grupo durante o expediente.'
                    : 'Precisa prestar mais atenção nos 402 áudios do Rafa e nos links do Fisfinto!'}
                </p>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-mono text-xs font-extrabold text-[#0B141A] uppercase"
                >
                  <RotateCcw className="h-4 w-4" />
                  Jogar Novamente
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[#8696A0]">
                  <span>
                    PERGUNTA {idx + 1} DE {QUIZ_QUESTIONS.length}
                  </span>
                  <span>PONTOS: {score}</span>
                </div>

                {/* Quote Bubble */}
                <div className="mt-5 rounded-2xl border border-[#25D366]/30 bg-[#005C4B]/40 p-5">
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">
                    {current.quote}
                  </div>
                  <div className="mt-2 font-mono text-[11px] text-[#25D366]">
                    Enviada em {current.date} no grupo Gnose
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {current.options.map((opt) => {
                    const isCorrect = opt === current.answer
                    const isPicked = opt === selected
                    let style = 'border-white/15 bg-[#18252D] text-white hover:border-[#25D366]'
                    if (selected) {
                      if (isCorrect) {
                        style = 'border-[#25D366] bg-[#25D366]/20 text-[#25D366]'
                      } else if (isPicked) {
                        style = 'border-[#FF4D4D] bg-[#FF4D4D]/20 text-[#FF4D4D]'
                      } else {
                        style = 'border-white/10 bg-[#18252D]/50 text-white/40'
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(selected)}
                        onClick={() => handleSelect(opt)}
                        className={`flex cursor-pointer items-center justify-between rounded-xl border-2 px-4 py-3.5 text-left font-display text-base font-bold transition-all disabled:cursor-default ${style}`}
                      >
                        <span>{opt}</span>
                        {selected && isCorrect && <CheckCircle2 className="h-4 w-4" />}
                        {selected && isPicked && !isCorrect && <XCircle className="h-4 w-4" />}
                      </button>
                    )
                  })}
                </div>

                {selected && (
                  <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl bg-[#0B141A] p-4 sm:flex-row sm:items-center">
                    <p className="text-xs leading-relaxed text-[#E9EDEF]/85">
                      {current.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="shrink-0 cursor-pointer rounded-lg bg-[#FFD60A] px-4 py-2 font-mono text-xs font-extrabold text-[#0B141A] uppercase"
                    >
                      {idx + 1 >= QUIZ_QUESTIONS.length ? 'Ver Placar' : 'Próxima →'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0B141A] py-10 text-center font-mono text-xs text-[#8696A0]">
        <div className="mx-auto max-w-5xl px-4">
          <div className="font-display text-xl font-extrabold text-[#F7F3E9]">
            GNOSE • 25 ANOS DE AMIZADE (2001–2026)
          </div>
          <p className="mt-2">
            A Mizeravi (Luiz Gustavo) • G Quiroga • Rofael Vorgas • Finsfinto • Mano • Dani Boy •
            Meta AI (em cativeiro)
          </p>
          <p className="mt-3 text-[11px] text-white/40">
            Feito com carinho, zoeira e zero horas produtivas. Confira também o blockbuster oficial:{' '}
            <a
              href="https://odeiatrabalhomovie.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="text-[#FFD60A] underline"
            >
              O Homem Que Odeia o Trabalho
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
