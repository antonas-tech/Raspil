import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import type { ComponentPropsWithoutRef, ElementType, ReactNode, PointerEvent } from 'react'
import { useRef } from 'react'

type MagneticButtonProps<T extends ElementType> = {
  as?: T
  children: ReactNode
  strength?: number
  className?: string
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

export default function MagneticButton<T extends ElementType = 'button'>({
  as,
  children,
  strength = 0.35,
  className,
  ...rest
}: MagneticButtonProps<T>) {
  const Tag = (as || 'button') as ElementType
  const ref = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const innerX = useMotionValue(0)
  const innerY = useMotionValue(0)
  const innerSpringX = useSpring(innerX, { stiffness: 300, damping: 22 })
  const innerSpringY = useSpring(innerY, { stiffness: 300, damping: 22 })

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
    innerX.set(relX * strength * 0.4)
    innerY.set(relY * strength * 0.4)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    innerX.set(0)
    innerY.set(0)
  }

  const MotionTag = motion(Tag) as ElementType

  return (
    <MotionTag
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={className}
      {...rest}
    >
      <motion.span
        style={{
          x: innerSpringX,
          y: innerSpringY,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        {children}
      </motion.span>
    </MotionTag>
  )
}
