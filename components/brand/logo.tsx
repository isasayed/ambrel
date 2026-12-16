import { useId } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Leaf over a falling drop: moss, bamboo and the drip from the Collections section. Placeholder until the brand
// designer's final SVG (PRD §15 #2). Veins are cut out with a mask so the mark works on any background.
export function LeafMark({ className }: { className?: string }) {
  const mask = `leaf${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  return (
    <svg viewBox="0 0 40 56" fill="currentColor" aria-hidden className={className}>
      <mask id={mask}>
        <rect width="40" height="56" fill="#fff" />
        <path d="M20 12V38M20 22L13.5 16M20 29L12.5 22.5M20 22L26.5 16M20 29L27.5 22.5" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
      </mask>
      <path mask={`url(#${mask})`} d="M20 2C34 12 36 30 20 43C4 30 6 12 20 2Z" />
      <path d="M20 46.5C20 46.5 25.5 51.5 25.5 53.2a5.5 5.5 0 0 1-11 0C14.5 51.5 20 46.5 20 46.5Z" />
    </svg>
  )
}

export function Logo({ size = "sm", className }: { size?: "sm" | "lg"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Ambrel home"
      className={cn("inline-flex flex-col items-center text-foreground", className)}
    >
      <LeafMark className={cn("text-primary", size === "sm" ? "h-7 w-5" : "h-14 w-10")} />
      <span
        className={cn(
          "font-serif uppercase italic leading-none tracking-[-0.02em]",
          size === "sm" ? "mt-1 text-[26px]" : "mt-3 text-[clamp(48px,6vw,64px)]"
        )}
      >
        Ambrel
      </span>
    </Link>
  )
}
