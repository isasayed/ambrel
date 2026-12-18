import { useId } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// A resin drop holding a suspended seed: amber keeps a moment, Ambrel keeps a memory.
// The seed and the glass highlight are cut out with a mask so the mark works on any background.
export function DropMark({ className }: { className?: string }) {
  const mask = `drop${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  return (
    <svg viewBox="0 0 40 56" fill="currentColor" aria-hidden className={className}>
      <mask id={mask}>
        <rect width="40" height="56" fill="#fff" />
        <path d="M15.5 41.5c.5-6 5-10.5 10.5-11.5-.5 6-5 10.5-10.5 11.5Z" fill="#000" />
        <path d="M15.5 41.5 13 44" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M10.5 36c0-4 1.5-8 3.5-11.5" stroke="#000" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </mask>
      <path mask={`url(#${mask})`} d="M20 2C20 2 36 21 36 37a16 16 0 0 1-32 0C4 21 20 2 20 2Z" />
    </svg>
  )
}

export function Logo({ size = "sm", className }: { size?: "sm" | "lg"; className?: string }) {
  return (
    <Link href="/" aria-label="Ambrel home" className={cn("inline-flex flex-col items-center text-foreground", className)}>
      {/* <DropMark className={cn("text-amber", size === "sm" ? "h-7 w-5" : "h-14 w-10")} /> */}
      <span
        className={cn(
          "font-brand leading-none tracking-[-0.01em] upercase",
          size === "sm" ? "mt-1 text-[28px]" : "mt-3 text-[clamp(52px,6.5vw,72px)]"
        )}
      >
        AMBREL
      </span>
    </Link>
  )
}
