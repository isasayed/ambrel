"use client"

import { Children } from "react"
import { motion, type Variants } from "motion/react"

export const easeLuxe = [0.22, 1, 0.36, 1] as const

const item: Variants = {
  // No blur here: animating filter on every section is paint-heavy. The hero keeps the one blur-in moment.
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeLuxe } },
}

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Animate each direct child in sequence (0.08s apart). */
  stagger?: boolean
  delay?: number
  amount?: number
}

/** Fade-and-rise scroll reveal (PRD §5.1). Runs once. */
export function Reveal({ children, className, stagger, delay = 0, amount = 0.3 }: RevealProps) {
  const variants: Variants = stagger
    ? { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: delay } } }
    : { hidden: item.hidden, show: { ...(item.show as object), transition: { duration: 0.8, ease: easeLuxe, delay } } }

  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount }} variants={variants}>
      {stagger ? Children.map(children, (c) => c && <motion.div variants={item}>{c}</motion.div>) : children}
    </motion.div>
  )
}
