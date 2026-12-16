"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"
import type { Stat } from "@/data/types"
import { cn } from "@/lib/utils"

/** Italic serif number that counts up once in view. SSR renders the final value (no-JS safe). */
export function StatCounter({ value, suffix = "", label, className }: Stat & { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!inView || reduce || !node) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => (node.textContent = `${Math.round(v)}${suffix}`),
    })
    return () => controls.stop()
  }, [inView, reduce, value, suffix])

  return (
    <div className={cn("text-center", className)}>
      <span ref={ref} className="block font-serif text-[clamp(48px,4.6vw,64px)] italic leading-none tracking-[-0.01em] tabular-nums">
        {value}
        {suffix}
      </span>
      <p className="mt-3 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
