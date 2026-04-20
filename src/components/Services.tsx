import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import { useRef } from 'react'
import Reveal from './Reveal'

type Service = {
  title: string
  desc: string
  spec: string
  icon: ReactNode
}

const SERVICES: Service[] = [
  {
    title: 'Прямолинейный распил',
    desc: 'Раскрой на форматно-раскроечных и пильных центрах Homag с подрезной пилой — идеальный торец без сколов.',
    spec: 'от 80 ₽/м.п.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
        <path d="M6 30h36" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="16" width="28" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 22h28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity=".6" />
        <circle cx="38" cy="34" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M38 30v8M34 34h8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Криволинейный рез',
    desc: 'Фигурный раскрой на 3-осевом ЧПУ: радиусы, пазы, отверстия и любая геометрия по вашему чертежу DXF/DWG.',
    spec: 'от 250 ₽/м.п.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
        <path d="M6 34c6 0 8-20 16-20s10 20 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="22" cy="14" r="2" fill="currentColor" />
        <circle cx="6" cy="34" r="1.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="42" cy="34" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Кромление ПВХ / меламин',
    desc: 'Автоматическая кромкооблицовочная линия: толщина 0.4–2 мм, цвет в тон, безупречная стыковка углов.',
    spec: 'от 40 ₽/м.п.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
        <rect x="8" y="18" width="32" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 18h32" stroke="currentColor" strokeWidth="3" />
        <path d="M12 25h24" stroke="currentColor" strokeWidth="1" opacity=".5" />
      </svg>
    ),
  },
  {
    title: 'Присадка и сверление',
    desc: 'Сверление под конфирматы, минификсы и эксцентрики на многошпиндельном станке. Допуск ±0.1 мм.',
    spec: 'от 12 ₽/отв.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
        <rect x="10" y="14" width="28" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="24" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="30" cy="24" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 24h12" stroke="currentColor" strokeWidth="1" opacity=".5" />
        <path d="M24 8v6M24 34v6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Фрезеровка фасадов',
    desc: 'Объёмные фасады из МДФ: классические филёнки, современный neo-classic, тонкие фаски и радиусы.',
    spec: 'от 2 100 ₽/м²',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
        <rect x="8" y="8" width="32" height="32" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="14" width="20" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 11l3 3M37 11l-3 3M11 37l3-3M37 37l-3-3" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    title: 'Деталировка из эскиза',
    desc: 'Превратим ваш эскиз или идею в готовый проект: карты раскроя, спецификации, список фурнитуры.',
    spec: 'бесплатно',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
        <path d="M10 8h20l10 10v22H10z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M30 8v10h10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 26h16M16 32h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 })
  const glowX = useTransform(mx, [0, 1], ['0%', '100%'])
  const glowY = useTransform(my, [0, 1], ['0%', '100%'])
  const glowBg = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, rgba(196,122,61,0.18), transparent 45%)`

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }
  const handleLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-ink-700/80 bg-gradient-to-b from-ink-850 to-ink-900 p-7 transition-colors duration-300 hover:border-oak-400/40"
    >
      {/* Hover glow — tracks cursor */}
      <motion.div
        style={{ background: glowBg }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Corner ticks */}
      <span className="absolute left-4 top-4 h-3 w-3 border-l border-t border-ink-600 transition-colors group-hover:border-oak-400" />
      <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-ink-600 transition-colors group-hover:border-oak-400" />
      <span className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-ink-600 transition-colors group-hover:border-oak-400" />
      <span className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-ink-600 transition-colors group-hover:border-oak-400" />

      <div className="relative">
        <div className="mb-8 flex items-center justify-between">
          <div className="grid h-12 w-12 place-items-center rounded-xl border border-ink-700 bg-ink-800/80 text-oak-300 transition-colors group-hover:border-oak-400/40 group-hover:text-oak-200">
            {service.icon}
          </div>
          <span className="text-[10px] uppercase tracking-[0.24em] text-steel-400">
            /0{index + 1}
          </span>
        </div>
        <h3 className="mb-2 text-xl font-semibold text-white sm:text-[22px]">
          {service.title}
        </h3>
        <p className="mb-8 text-sm leading-relaxed text-steel-300">{service.desc}</p>
        <div className="flex items-center justify-between border-t border-ink-700/80 pt-5 text-sm">
          <span className="font-display font-semibold text-oak-300">{service.spec}</span>
          <span className="inline-flex items-center gap-1.5 text-steel-300 transition-colors group-hover:text-white">
            Подробнее
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:mb-20 sm:flex-row sm:items-end">
          <Reveal>
            <div>
              <div className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-oak-300">
                <span className="h-px w-8 bg-oak-400" />
                Услуги цеха
              </div>
              <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl">
                Всё, что нужно для готовой
                <span className="text-oak-400"> детали.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-sm text-steel-300 sm:text-base">
              Шесть технологических участков под одной крышей — от деталировки до
              упаковки готового заказа. Работаем с ЛДСП, МДФ, фанерой и массивом.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
