import { motion } from 'framer-motion'
import MagneticButton from './MagneticButton'
import Reveal from './Reveal'

export default function CTA() {
  return (
    <section id="cta" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-ink-700/80 bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 p-8 sm:p-16">
            {/* Backdrop glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-1/2 left-1/2 h-[140%] w-[140%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(196,122,61,0.22),transparent_70%)]"
            />
            {/* Ambient blueprint */}
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="ctaGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2a2d33" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#ctaGrid)" />
            </svg>

            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-oak-300">
                  <span className="h-px w-8 bg-oak-400" />
                  Рассчитать стоимость
                </div>
                <h2 className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-5xl">
                  Пришлите чертёж —<br />
                  посчитаем <span className="text-oak-400">за 15 минут.</span>
                </h2>
                <p className="mt-5 max-w-md text-sm text-steel-300 sm:text-base">
                  Ответим в WhatsApp или Telegram, пришлём карту раскроя и точную
                  стоимость. Без предоплаты и без обязательств.
                </p>
              </div>

              {/* Inline form */}
              <motion.form
                onSubmit={(e) => e.preventDefault()}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3 rounded-2xl border border-ink-700/80 bg-ink-900/70 p-5 backdrop-blur sm:p-6"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-steel-400">
                      Имя
                    </span>
                    <input
                      type="text"
                      className="h-12 w-full rounded-xl border border-ink-700 bg-ink-950/60 px-4 text-sm text-white outline-none transition-colors focus:border-oak-400"
                      placeholder="Алексей"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-steel-400">
                      Телефон
                    </span>
                    <input
                      type="tel"
                      className="h-12 w-full rounded-xl border border-ink-700 bg-ink-950/60 px-4 text-sm text-white outline-none transition-colors focus:border-oak-400"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-steel-400">
                    Что нужно распилить
                  </span>
                  <textarea
                    rows={3}
                    className="w-full resize-none rounded-xl border border-ink-700 bg-ink-950/60 p-4 text-sm text-white outline-none transition-colors focus:border-oak-400"
                    placeholder="ЛДСП Egger, 16 мм, ~6 м², кромка 2 мм"
                  />
                </label>
                <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center">
                  <MagneticButton
                    as="button"
                    type="submit"
                    className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-oak-400 px-6 text-sm font-semibold text-ink-950 shadow-oak-glow transition-[background,box-shadow] duration-300 hover:bg-oak-300 hover:shadow-[0_20px_60px_-15px_rgba(196,122,61,0.75)]"
                  >
                    Отправить заявку
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </MagneticButton>
                  <p className="text-[11px] leading-snug text-steel-400 sm:max-w-[160px]">
                    Нажимая кнопку, вы соглашаетесь с политикой обработки данных.
                  </p>
                </div>
              </motion.form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
