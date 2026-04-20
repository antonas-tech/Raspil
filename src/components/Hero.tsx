import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import MagneticButton from './MagneticButton'

const TITLE_LINE_1 = 'Идеальный рез.'
const TITLE_LINE_2 = 'Точность до миллиметра.'

const ease = [0.22, 1, 0.36, 1] as const

const wordVariants = {
  hidden: { y: '110%', opacity: 0 },
  show: (i: number) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 0.9, ease, delay: 0.15 + i * 0.06 },
  }),
}

function StaggeredTitle({ text, baseDelay = 0 }: { text: string; baseDelay?: number }) {
  const words = text.split(' ')
  return (
    <span className="block">
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 pr-[0.25em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            variants={wordVariants}
            custom={i + baseDelay}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const fgY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2])

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-36 sm:items-center sm:pt-24"
    >
      {/* Background layers */}
      <motion.div
        style={reduce ? undefined : { y: bgY }}
        aria-hidden
        className="absolute inset-0 -z-30"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(196,122,61,0.18),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(60,70,90,0.25),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0b0d_0%,#0f1013_60%,#0a0b0d_100%)]" />
      </motion.div>

      {/* Grid / blueprint */}
      <motion.div
        style={reduce ? undefined : { y: midY }}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.22]"
      >
        <svg
          className="h-full w-full"
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#2a2d33"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="fade" cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#fade)" />
        </svg>
      </motion.div>

      {/* 3D-ish router bit illustration */}
      <motion.div
        style={reduce ? undefined : { y: fgY, opacity }}
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 hidden h-[120%] w-[60%] -translate-y-1/2 sm:block"
      >
        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg viewBox="0 0 600 600" className="h-full w-full">
            <defs>
              <linearGradient id="steelGrad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#3a3d45" />
                <stop offset="50%" stopColor="#6b7280" />
                <stop offset="100%" stopColor="#1a1b1f" />
              </linearGradient>
              <linearGradient id="oakGrad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#e6b079" />
                <stop offset="100%" stopColor="#8c4d24" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>
            <g transform="translate(300 300)">
              {/* Outer dashed ring */}
              <circle
                r="260"
                fill="none"
                stroke="#c47a3d"
                strokeOpacity="0.15"
                strokeWidth="1"
                strokeDasharray="2 8"
              />
              <circle
                r="220"
                fill="none"
                stroke="#c47a3d"
                strokeOpacity="0.25"
                strokeWidth="1"
                strokeDasharray="1 14"
              />
              {/* Router bit body */}
              <g>
                <ellipse rx="80" ry="14" fill="url(#steelGrad)" />
                <rect x="-60" y="-120" width="120" height="120" fill="url(#steelGrad)" rx="4" />
                <ellipse cx="0" cy="-120" rx="60" ry="10" fill="#6b7280" />
                {/* Flutes */}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <path
                    key={i}
                    d={`M ${-60 + i * 24} -120 L ${-56 + i * 24} 0`}
                    stroke="#0f1013"
                    strokeWidth="2"
                  />
                ))}
                {/* Shank */}
                <rect x="-24" y="-220" width="48" height="100" fill="url(#steelGrad)" />
                {/* Tip */}
                <polygon points="-60,0 60,0 0,40" fill="#2a2d33" />
                {/* Oak accent */}
                <circle r="180" fill="none" stroke="url(#oakGrad)" strokeOpacity="0.35" strokeWidth="1" />
              </g>
              {/* Glow */}
              <circle r="40" fill="#c47a3d" opacity="0.25" filter="url(#glow)" />
            </g>
          </svg>
        </motion.div>
        {/* Warm highlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(196,122,61,0.25),transparent_55%)]" />
      </motion.div>

      {/* Noise */}
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-50" aria-hidden />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.04 } } }}
          className="max-w-4xl"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
            }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-700/80 bg-ink-900/60 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-steel-300 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-oak-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-oak-400" />
            </span>
            Цех работает · Запись на распил открыта
          </motion.div>

          <h1 className="font-display text-[clamp(2.6rem,7vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-white">
            <StaggeredTitle text={TITLE_LINE_1} />
            <span className="block">
              <span className="relative inline-block">
                <StaggeredTitle text={TITLE_LINE_2} baseDelay={TITLE_LINE_1.split(' ').length} />
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.3, duration: 1, ease }}
                  className="absolute -bottom-1 left-0 block h-[3px] w-full origin-left bg-gradient-to-r from-oak-400 via-oak-200 to-transparent"
                />
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease }}
            className="mt-8 max-w-xl text-balance text-base text-steel-300 sm:text-lg"
          >
            Профессиональный распил и кромление ЛДСП, МДФ, фанеры и массива на
            станках с ЧПУ. От деталировки до готовых деталей — в срок, без сколов
            и переделок.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <MagneticButton
              as="a"
              href="#cta"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-oak-400 px-7 text-[15px] font-semibold text-ink-950 shadow-[0_10px_40px_-10px_rgba(196,122,61,0.55)] transition-[background,box-shadow] duration-300 hover:bg-oak-300 hover:shadow-[0_20px_60px_-15px_rgba(196,122,61,0.75)]"
            >
              Рассчитать стоимость
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#services"
              strength={0.2}
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-ink-600 bg-ink-900/60 px-7 text-[15px] font-semibold text-white backdrop-blur transition-colors duration-300 hover:border-steel-400 hover:bg-ink-800/70"
            >
              Прайс-лист
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>
          </motion.div>

          {/* Micro-stats */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8, ease }}
            className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-ink-700/70 pt-8"
          >
            {[
              { k: '0.1 мм', v: 'Точность реза' },
              { k: '24 часа', v: 'Срок деталировки' },
              { k: '7 лет', v: 'В ремонте и мебели' },
            ].map((s) => (
              <div key={s.v} className="flex flex-col gap-1">
                <dt className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {s.k}
                </dt>
                <dd className="text-xs text-steel-400 sm:text-sm">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="pointer-events-none absolute bottom-6 right-6 hidden items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-steel-400 sm:flex"
        >
          Скролл
          <span className="relative block h-10 w-px overflow-hidden bg-ink-700">
            <motion.span
              className="absolute left-0 top-0 block h-3 w-px bg-oak-400"
              animate={{ y: [0, 40, 0] }}
              transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  )
}
