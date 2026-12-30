import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE_CHALOOO } from '../lib/motion'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

export function Reveal({ children, delay = 0, y = 20, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EASE_CHALOOO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
