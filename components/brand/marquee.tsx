"use client"

import { Fragment, useState } from "react"
import { Pause, Play } from "lucide-react"
import { marqueeWords } from "@/data/site"
import { cn } from "@/lib/utils"
import { FlowerIcon } from "./icons"

/**
 * Infinite keyword band (PRD §6.2 H3). CSS-only loop; screen readers get the list once.
 * Pause button = WCAG 2.2.2 (moving content needs a pause any input can reach); hover still pauses too.
 * Under reduced motion the loop is off, so the button is hidden with it.
 */
export function Marquee({ words = marqueeWords }: { words?: string[] }) {
  const [paused, setPaused] = useState(false)
  const track = (
    <div className="flex shrink-0 items-center">
      {[...words, ...words].map((w, i) => (
        <Fragment key={i}>
          <span className="px-8 font-serif text-[19px] text-foreground/85 md:px-12 md:text-[22px]">{w}</span>
          <FlowerIcon variant={i % 3} className="size-7 shrink-0 animate-spin-slow text-foreground/70 md:size-8" />
        </Fragment>
      ))}
    </div>
  )
  return (
    <div className="group relative flex h-14 overflow-hidden bg-card md:h-[72px]">
      <p className="sr-only">{words.join(", ")}</p>
      <div aria-hidden className={cn("flex animate-marquee group-hover:[animation-play-state:paused]", paused && "[animation-play-state:paused]")}>
        {track}
        {track}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play scrolling words" : "Pause scrolling words"}
        className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-card text-foreground/80 shadow-[0_2px_10px_rgb(42_21_10/0.12)] transition-colors hover:text-foreground motion-reduce:hidden md:right-6"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  )
}
