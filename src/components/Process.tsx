import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'

const STEPS = [
  {
    num: '01',
    title: 'Заявка',
    time: '15 минут',
    text: 'Вы присылаете эскиз, размеры или готовый файл. Менеджер уточняет материал, кромку и сроки.',
  },
  {
    num: '02',
    title: 'Деталировка',
    time: 'до 24 часов',
    text: 'Инженер готовит карту раскроя, спецификацию деталей и точный расчёт стоимости работ.',
  },
  {
    num: '03',
    title: 'Распил и кромление',
    time: '1–3 дня',
    text: 'Плиты поступают на форматно-раскроечный центр, затем на кромкооблицовочную линию и ЧПУ-присадку.',
  },
  {
    num: '04',
    title: 'Контроль качества',
    time: '30 минут',
    text: 'ОТК проверяет геометрию, кромку и отверстия. Каждая партия фотографируется для отчёта.',
  },
  {
    num: '05',
    title: 'Выдача или доставка',
    time: 'в день готовности',
    text: 'Упаковываем в плёнку, комплектуем, везём по городу и области. Самовывоз — бесплатно.',
  },
]

export default function Process() {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 40%'],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const sparkY = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-3xl sm:mb-24">
          <Reveal>
            <div className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-oak-300">
              <span className="h-px w-8 bg-oak-400" />
              Этапы работы
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl">
              Один путь от идеи
              <br />
              до <span className="text-oak-400">готовой детали.</span>
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className="relative">
          {/* Timeline rail */}
          <div
            aria-hidden
            className="absolute left-[22px] top-0 bottom-0 w-px bg-ink-700 sm:left-1/2"
          />
          {/* Fill */}
          <motion.div
            aria-hidden
            style={{ height: lineHeight }}
            className="absolute left-[22px] top-0 w-px bg-gradient-to-b from-oak-300 via-oak-400 to-oak-500 sm:left-1/2"
          />
          {/* Moving spark */}
          <motion.div
            aria-hidden
            style={{ top: sparkY }}
            className="absolute left-[22px] h-6 w-6 -translate-x-1/2 -translate-y-1/2 sm:left-1/2"
          >
            <div className="absolute inset-0 rounded-full bg-oak-400 opacity-60 blur-md" />
            <div className="absolute inset-1.5 rounded-full bg-white shadow-[0_0_18px_2px_rgba(196,122,61,0.75)]" />
          </motion.div>

          <ul className="space-y-10 sm:space-y-20">
            {STEPS.map((step, i) => {
              const left = i % 2 === 0
              return (
                <li key={step.num} className="relative">
                  <div className="sm:grid sm:grid-cols-2 sm:gap-12">
                    {/* Node */}
                    <div
                      className={`absolute left-[22px] top-5 z-10 -translate-x-1/2 sm:left-1/2 sm:top-8`}
                    >
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: '-20% 0px' }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="grid h-11 w-11 place-items-center rounded-full border border-oak-400/50 bg-ink-950 font-display text-xs font-bold text-oak-300 backdrop-blur"
                      >
                        {step.num}
                      </motion.div>
                    </div>

                    {/* Card */}
                    <motion.div
                      initial={{ opacity: 0, x: left ? -30 : 30, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: '-15% 0px' }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className={`ml-14 rounded-2xl border border-ink-700/80 bg-gradient-to-b from-ink-850 to-ink-900 p-6 transition-colors duration-300 hover:border-oak-400/40 sm:ml-0 sm:p-8 ${
                        left ? 'sm:col-start-1 sm:mr-10 sm:text-right' : 'sm:col-start-2 sm:ml-10'
                      }`}
                    >
                      <div
                        className={`mb-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-oak-300 ${
                          left ? 'sm:flex-row-reverse' : ''
                        }`}
                      >
                        <span className="h-px w-6 bg-oak-400" />
                        {step.time}
                      </div>
                      <h3 className="mb-3 font-display text-2xl font-bold text-white sm:text-3xl">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-steel-300 sm:text-base">
                        {step.text}
                      </p>
                    </motion.div>

                    {left && <div className="hidden sm:block" />}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
