import { cn } from "@/lib/utils"
import { Reveal } from "@/components/motion/reveal"

export function Eyebrow({ children, align = "center", className }: { children: React.ReactNode; align?: "center" | "left"; className?: string }) {
  return (
    <p
      className={cn(
        "text-sm font-medium leading-none text-eyebrow",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {children}
    </p>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  line1: string
  line2Italic: string
  description?: React.ReactNode
  align?: "center" | "left"
  as?: "h1" | "h2"
  className?: string
}

/** Roman statement + italic emotional turn (PRD §4.4 #2), revealed on scroll. */
export function SectionHeading({ eyebrow, line1, line2Italic, description, align = "center", as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <Reveal stagger className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-[680px]", className)}>
      {eyebrow && <Eyebrow align={align}>{eyebrow}</Eyebrow>}
      <Tag className={cn(eyebrow && "mt-4", "font-serif text-[clamp(36px,4.4vw,64px)] leading-[1.02] font-light tracking-[-0.025em] text-balance")}>
        {line1}
        <br />
        <em>{line2Italic}</em>
      </Tag>
      {description && (
        <p className={cn("mt-5 text-[15px] leading-relaxed text-muted-foreground md:text-base", align === "center" && "mx-auto max-w-[560px]")}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
