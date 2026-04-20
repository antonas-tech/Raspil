import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MagneticButton from './MagneticButton'

const NAV = [
  { label: 'Услуги', href: '#services' },
  { label: 'Преимущества', href: '#why' },
  { label: 'Процесс', href: '#process' },
  { label: 'Контакты', href: '#footer' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        scrolled
          ? 'bg-ink-950/70 backdrop-blur-xl border-b border-ink-700/70'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-white"
          aria-label="Миллиметр — на главную"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center">
            <svg
              viewBox="0 0 40 40"
              className="h-9 w-9 text-oak-400 transition-transform duration-700 group-hover:rotate-180"
              fill="none"
            >
              <circle
                cx="20"
                cy="20"
                r="16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="2 4"
              />
              <circle
                cx="20"
                cy="20"
                r="8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-tight">
              МИЛЛИ<span className="text-oak-400">.</span>МЕТР
            </span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-steel-400">
              CNC Woodcut
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative rounded-full px-4 py-2 text-sm text-steel-300 transition-colors hover:text-white"
            >
              <span className="relative z-10">{item.label}</span>
              <span className="absolute inset-0 scale-90 rounded-full bg-ink-800/0 opacity-0 transition-all duration-300 hover:scale-100 hover:bg-ink-800/80 hover:opacity-100" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <MagneticButton
            as="a"
            href="#cta"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-oak-400 px-5 text-sm font-semibold text-ink-950 transition-[background,box-shadow] duration-300 hover:bg-oak-300 hover:shadow-oak-glow"
          >
            Оставить заявку
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label="Открыть меню"
          onClick={() => setOpen((v) => !v)}
          className="relative grid h-11 w-11 place-items-center rounded-full border border-ink-700 text-white md:hidden"
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition-transform duration-300 ${
                open ? 'translate-y-1.5 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-white transition-opacity duration-300 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-5 bg-white transition-transform duration-300 ${
                open ? '-translate-y-1.5 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-ink-700/60 bg-ink-900/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-5">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base text-steel-200 transition-colors hover:bg-ink-800 hover:text-white"
                >
                  {item.label}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-steel-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-oak-400 px-5 text-sm font-semibold text-ink-950"
              >
                Оставить заявку
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
