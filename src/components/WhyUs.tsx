import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Reveal from './Reveal'

type Stat = {
  value: number
  suffix: string
  decimals?: number
  label: string
  hint: string
}

const STATS: Stat[] = [
  { value: 0.1, suffix: ' мм', decimals: 1, label: 'Точность реза', hint: 'Допуск на каждой детали' },
  { value: 1, suffix: ' день', label: 'Минимальный срок', hint: 'От заявки до готовых деталей' },
  { value: 7, suffix: '', label: 'Станков с ЧПУ', hint: 'Homag, Felder, SCM' },
  { value: 48000, suffix: ' м²', label: 'Распилено в год', hint: 'ЛДСП, МДФ, фанеры, массива' },
]

const ADVANTAGES = [
  {
    title: 'Европейское оборудование',
    text: 'Homag SAWTEQ, Felder, SCM Morbidelli — станки с сервоприводами и давлением прижима от 6 бар.',
  },
  {
    title: 'Карта раскроя без потерь',
    text: 'ПО Basis и MaxCut оптимизирует раскрой до 97% полезной площади плиты — экономите на материале.',
  },
  {
    title: 'Контроль ОТК на каждом этапе',
    text: 'Три точки проверки геометрии и качества кромки. Брак переделываем за свой счёт.',
  },
  {
    title: 'Официальный договор',
    text: 'Работаем с юр. и физ. лицами, НДС, закрывающие документы, гарантия 12 месяцев.',
  },
]

function Counter({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => {
    const n = decimals === 0 ? Math.round(latest) : latest
    if (n >= 1000) return n.toLocaleString('ru-RU')
    return n.toFixed(decimals)
  })

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, {
        duration: 1.6,
        ease: [0.22, 1, 0.36, 1],
      })
      return () => controls.stop()
    }
  }, [inView, value, count])

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{rounded}</motion.span>
      <span className="ml-1 text-steel-400 text-[0.55em] sm:text-[0.45em]">{suffix}</span>
    </span>
  )
}

export default function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden py-24 sm:py-32">
      {/* bg texture */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(196,122,61,0.08),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 grid gap-10 sm:mb-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-oak-300">
              <span className="h-px w-8 bg-oak-400" />
              Почему мы
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl">
              Технологии, которые
              <br />
              <span className="text-oak-400">не ошибаются</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex items-end lg:col-span-5">
            <p className="max-w-md text-sm text-steel-300 sm:text-base">
              Цех спроектирован как одна производственная линия — от поступления
              плит до выдачи готового заказа. Каждая операция закреплена за
              отдельным станком и оператором.
            </p>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="relative grid grid-cols-1 overflow-hidden rounded-3xl border border-ink-700/80 bg-gradient-to-b from-ink-850 to-ink-900 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border-ink-700/80 p-8 sm:p-10 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r sm:[&:not(:last-child)]:border-b-0 sm:[&:nth-child(1)]:border-b sm:[&:nth-child(2)]:border-b lg:[&:nth-child(1)]:border-b-0 lg:[&:nth-child(2)]:border-b-0 lg:[&:nth-child(2)]:border-r lg:[&:nth-child(3)]:border-r"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(300px_circle_at_50%_0%,rgba(196,122,61,0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-4 text-[10px] uppercase tracking-[0.24em] text-steel-400">
                  /0{i + 1}
                </div>
                <div className="font-display text-5xl font-extrabold text-white sm:text-6xl">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </div>
                <div className="mt-4 text-sm font-semibold text-white">{s.label}</div>
                <div className="mt-1 text-xs text-steel-400">{s.hint}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Advantages list */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-2">
          {ADVANTAGES.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex gap-5 rounded-2xl border border-ink-700/70 bg-ink-900/60 p-6 transition-colors duration-300 hover:border-oak-400/40"
            >
              <div className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-oak-400/40 text-oak-300">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold text-white">{a.title}</h3>
                <p className="text-sm text-steel-300">{a.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
