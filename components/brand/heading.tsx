import { cn } from "@/lib/utils"
import { Reveal } from "@/components/motion/reveal"

interface SectionHeadingProps {
  title: string
  description?: React.ReactNode
  align?: "center" | "left"
  as?: "h1" | "h2"
  className?: string
}

/** One balanced roman headline (no kicker, no italic turn), revealed on scroll. Page titles (h1) step up a size. */
export function SectionHeading({ title, description, align = "center", as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <Reveal stagger className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-[720px]", className)}>
      <Tag
        className={cn(
          // Size first: tailwind-merge drops a leading-* that comes before a text-* size.
          Tag === "h1" ? "text-[clamp(44px,5.6vw,80px)]" : "text-[clamp(32px,4vw,56px)]",
          "font-serif leading-[1.05] font-light tracking-[-0.025em] text-balance"
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-5 text-[15px] leading-relaxed text-muted-foreground md:text-base", align === "center" && "mx-auto max-w-[560px]")}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
