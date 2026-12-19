"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

/**
 * Scroll-linked drift for decorative elements only (PRD §5.1). `offset` px each way.
 * Reduced motion is handled in CSS (motion-reduce:transform-none!), not JS: the server can't know the
 * preference, so a JS branch made the hydrated transform differ from the server HTML.
 */
export function Parallax({ children, offset = 60, className }: { children: React.ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  return (
    <motion.div ref={ref} style={{ y }} className={`motion-reduce:transform-none! ${className ?? ""}`}>
      {children}
    </motion.div>
  )
}
