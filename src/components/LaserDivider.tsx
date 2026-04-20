import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function LaserDivider({ reverse = false }: { reverse?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px -20% 0px' })

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative mx-auto flex h-24 w-full max-w-7xl items-center px-5 sm:px-8"
    >
      <div className="relative h-px w-full overflow-visible">
        {/* Base line */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-ink-700 to-transparent" />

        {/* Laser draw line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: reverse ? 'right' : 'left' }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-oak-400 to-transparent"
        />

        {/* Laser head */}
        <motion.div
          initial={{ left: reverse ? '100%' : '0%', opacity: 0 }}
          animate={
            inView
              ? {
                  left: reverse ? '0%' : '100%',
                  opacity: [0, 1, 1, 0],
                }
              : {}
          }
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], times: [0, 0.1, 0.9, 1] }}
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="absolute inset-0 rounded-full bg-oak-400 blur-md opacity-80" />
          <div className="absolute inset-1.5 rounded-full bg-white" />
        </motion.div>

        {/* Ticks */}
        <div className="absolute inset-x-0 -bottom-2 flex justify-between opacity-30">
          {Array.from({ length: 32 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{
                delay: 0.4 + i * 0.015,
                duration: 0.4,
                ease: 'easeOut',
              }}
              className={`block w-px origin-top bg-steel-400 ${
                i % 4 === 0 ? 'h-3' : 'h-1.5'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
