"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight, Star } from "lucide-react"
import { testimonials } from "@/data/site"
import type { Testimonial } from "@/data/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { QuoteGlyph } from "@/components/brand/icons"
import { BottleMask } from "@/components/brand/bottle-mask"
import { Parallax } from "@/components/motion/parallax"
import { easeLuxe } from "@/components/motion/reveal"

const tones = ["#8e3f10", "#2a150a", "#7a4a1c", "#5e3a52", "#a0480f", "#4e3a2a"] // resin/copal/plum, all ≥ 4.5:1 with white
const initials = (n: string) => n.split(" ").map((p) => p[0]).join("").slice(0, 2)

function TestimonialCard({ t, tone }: { t: Testimonial; tone: string }) {
  return (
    <figure className="notched rounded-2xl bg-card text-left" style={{ ["--seam" as string]: "calc(100% - 84px)" }}>
      <div className="p-5 pb-6 md:p-6">
        <div className="flex items-start justify-between">
          <QuoteGlyph className="h-8 w-10 text-foreground" />
          <div className="flex gap-0.5 text-star" role="img" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className={cn("size-4", i < t.rating ? "fill-current" : "opacity-30")} />
            ))}
          </div>
        </div>
        <blockquote className="mt-4 text-[16px] leading-relaxed md:text-[17px]">{t.quote}</blockquote>
      </div>
      <figcaption className="flex h-[84px] items-center gap-3 border-t border-dashed px-5 md:px-6">
        <span aria-hidden className="grid size-12 place-items-center rounded-lg font-serif text-xl text-white" style={{ background: tone }}>
          {initials(t.name)}
        </span>
        <span>
          <span className="block font-medium">{t.name}</span>
          <span className="block text-xs text-muted-foreground">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

/**
 * Desktop: card · bottle · card, a sliding window of two quotes. Mobile: one card, swipeable.
 * Arrows step by one quote. No autoplay (PRD §6.2 H8).
 */
export function TestimonialCarousel() {
  const n = testimonials.length
  const [[idx, dir], setState] = useState<[number, number]>([0, 1])
  const go = (d: number) => setState(([i]) => [(i + d + n) % n, d])
  const slots = [idx, (idx + 1) % n]

  const slide = {
    initial: (d: number) => ({ opacity: 0, x: 30 * d }),
    animate: { opacity: 1, x: 0, transition: { duration: 0.45, ease: easeLuxe } },
    exit: (d: number) => ({ opacity: 0, x: -30 * d, transition: { duration: 0.3 } }),
  }

  const card = (slot: number) => (
    <AnimatePresence mode="popLayout" custom={dir} initial={false}>
      <motion.div key={slots[slot]} custom={dir} variants={slide} initial="initial" animate="animate" exit="exit">
        <TestimonialCard t={testimonials[slots[slot]]} tone={tones[slots[slot] % tones.length]} />
      </motion.div>
    </AnimatePresence>
  )

  return (
    <div className="relative mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
      <Parallax offset={50} className="relative z-10 mx-auto mb-5 w-[220px] md:w-[260px] lg:order-2 lg:mb-0 lg:w-[300px]">
        <BottleMask variant="flask" src="/images/oud.svg" alt="An amber Ambrel bottle against dark oud wood" sizes="300px" />
      </Parallax>

      <motion.div
        aria-live="polite"
        className="touch-pan-y lg:order-1 lg:mt-20"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(1)
          else if (info.offset.x > 60) go(-1)
        }}
      >
        {card(0)}
      </motion.div>
      <div aria-live="polite" className="hidden lg:order-3 lg:mt-44 lg:block">
        {card(1)}
      </div>

      <div className="flex justify-center gap-3 lg:order-4 lg:col-start-2">
        <Button size="round" aria-label="Previous testimonial" onClick={() => go(-1)}>
          <ArrowLeft />
        </Button>
        <Button size="round" aria-label="Next testimonial" onClick={() => go(1)}>
          <ArrowRight />
        </Button>
      </div>
    </div>
  )
}
