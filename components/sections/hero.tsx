import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/brand/heading"

// Load choreography is CSS (animate-rise / animate-settle) so it runs before hydration: no LCP penalty.
const d = (ms: number) => ({ animationDelay: `${ms}ms` })

/**
 * Backlit-resin hero: an amber glow behind the bottle, as if the light were coming through amber. The section is
 * pulled up under the header (transparent over it on the home page) so the glow runs to the top of the screen.
 * The visual bleeds off the right edge on desktop and is feathered into the glow (hero-feather in globals.css).
 */
export function Hero() {
  return (
    <section className="relative isolate -mt-[73px] overflow-hidden bg-amber-glow pt-[73px] md:-mt-[89px] md:pt-[89px]">
      <div className="container-site grid items-center gap-8 pt-8 pb-16 md:gap-12 md:pt-12 lg:min-h-[720px] lg:grid-cols-2 lg:gap-6 lg:pt-10 lg:pb-20">
        <div className="relative z-10 text-center">
          <div className="animate-rise" style={d(100)}>
            <Eyebrow>Luxury fragrance house</Eyebrow>
          </div>
          <h1 className="mt-6 font-serif text-[clamp(48px,8vw,120px)] leading-[0.92] font-light tracking-[-0.035em]">
            <span className="block animate-rise" style={d(150)}>
              Made to stick
            </span>
            <span className="block animate-rise" style={d(300)}>
              in your memory
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-[440px] text-[15px] leading-relaxed text-muted-foreground md:text-base animate-rise" style={d(450)}>
            Discover refined fragrances made for unforgettable moments. Each scent is blended with delicate notes, timeless character, and a touch of quiet luxury.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 animate-rise md:mt-8" style={d(600)}>
            <Button asChild size="pill">
              <Link href="/collections/">Shop Now</Link>
            </Button>
            <Button asChild variant="arrow">
              <Link href="/#collections">
                Explore Collections <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        {/* Phones: in the flow under the copy, capped so the whole bottle fits in the first screen (390×844).
            Small laptops (lg): pinned right at 68% height so it stays clear of the headline.
            xl and up: pinned to the section's right edge at full height. */}
        <div className="hero-feather relative mx-auto aspect-square w-full max-w-[340px] animate-settle sm:max-w-[420px] lg:absolute lg:top-1/2 lg:right-0 lg:mx-0 lg:h-[68%] lg:w-auto lg:max-w-none lg:-translate-y-1/2 xl:inset-y-0 xl:h-full xl:translate-y-0" style={d(200)}>
          <Image
            src="/images/hero-visual.webp"
            alt="An Ambrel perfume bottle on a mossy branch dripping golden resin, with white blossoms, framed by a glowing orange arch"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 60vw, 420px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
