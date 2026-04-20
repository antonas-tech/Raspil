import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer id="footer" className="relative border-t border-ink-700/70 bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        {/* Large wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 select-none overflow-hidden"
          aria-hidden
        >
          <div className="font-display text-[clamp(3rem,14vw,12rem)] font-extrabold leading-[0.85] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_#2f3138]">
            МИЛЛИ<span className="text-oak-400">.</span>МЕТР
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 border-t border-ink-700/70 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-steel-400">
              Контакты
            </div>
            <a
              href="tel:+74951234567"
              className="mb-2 block font-display text-2xl font-semibold text-white transition-colors hover:text-oak-300"
            >
              +7 (495) 123-45-67
            </a>
            <a
              href="mailto:zakaz@millimetr.pro"
              className="block text-sm text-steel-300 transition-colors hover:text-white"
            >
              zakaz@millimetr.pro
            </a>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { name: 'WhatsApp', href: '#' },
                { name: 'Telegram', href: '#' },
                { name: 'Viber', href: '#' },
              ].map((m) => (
                <a
                  key={m.name}
                  href={m.href}
                  className="group relative inline-flex h-9 items-center gap-2 overflow-hidden rounded-full border border-ink-700 bg-ink-900 px-3 text-xs text-steel-300 transition-colors hover:border-oak-400/40 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-oak-400" />
                  {m.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-steel-400">
              Производство
            </div>
            <div className="text-sm leading-relaxed text-steel-300">
              г. Москва,
              <br />
              ул. Станочная, 7с3
              <br />
              <span className="text-steel-400">Пн–Сб · 09:00–20:00</span>
            </div>
          </div>

          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-steel-400">
              Навигация
            </div>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Услуги', href: '#services' },
                { label: 'Преимущества', href: '#why' },
                { label: 'Процесс', href: '#process' },
                { label: 'Прайс-лист', href: '#' },
                { label: 'Оборудование', href: '#' },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-2 text-steel-300 transition-colors hover:text-white"
                  >
                    <span className="h-px w-3 bg-ink-600 transition-all duration-300 group-hover:w-6 group-hover:bg-oak-400" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-steel-400">
              Оборудование
            </div>
            <ul className="space-y-2 text-sm text-steel-300">
              <li>Homag SAWTEQ B-300</li>
              <li>Felder KDT-400</li>
              <li>SCM Morbidelli N100</li>
              <li>IMA Novimat Contour</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-ink-700/70 pt-6 text-xs text-steel-400 sm:flex-row sm:items-center">
          <div>© {year} Миллиметр. Все права защищены.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="transition-colors hover:text-white">
              Политика конфиденциальности
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Публичная оферта
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
