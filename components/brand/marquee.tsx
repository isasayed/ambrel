import { Fragment } from "react"
import { marqueeWords } from "@/data/site"
import { FlowerIcon } from "./icons"

/** Infinite keyword band (PRD §6.2 H3). CSS-only loop; screen readers get the list once. */
export function Marquee({ words = marqueeWords }: { words?: string[] }) {
  const track = (
    <div className="flex shrink-0 items-center">
      {[...words, ...words].map((w, i) => (
        <Fragment key={i}>
          <span className="px-8 text-[15px] uppercase tracking-[0.04em] text-foreground/80 md:px-12 md:text-[17px]">{w}</span>
          <FlowerIcon variant={i % 3} className="size-7 shrink-0 animate-spin-slow text-foreground/70 md:size-8" />
        </Fragment>
      ))}
    </div>
  )
  return (
    <div className="group relative flex h-14 overflow-hidden bg-card md:h-[72px]">
      <p className="sr-only">{words.join(" · ")}</p>
      <div aria-hidden className="flex animate-marquee group-hover:[animation-play-state:paused]">
        {track}
        {track}
      </div>
    </div>
  )
}
