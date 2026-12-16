import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/brand/heading"

// Load choreography is CSS (animate-rise / animate-settle) so it runs before hydration: no LCP penalty.
const d = (ms: number) => ({ animationDelay: `${ms}ms` })

/**
 * Peach still-life hero. The section is pulled up under the header (which stays transparent over it on the home
 * page) so the warm background runs to the top of the screen. The visual bleeds off the right edge on desktop
 * and is feathered into the background (hero-feather in globals.css).
 */
export function Hero() {
  return (
    <section className="relative isolate -mt-[73px] overflow-hidden bg-[#f3d4b9] bg-[url(/images/hero-bg.webp)] bg-cover bg-center pt-[73px] md:-mt-[89px] md:pt-[89px]">
      <div className="container-site grid items-center gap-8 pt-8 pb-16 md:gap-12 md:pt-12 lg:min-h-[720px] lg:grid-cols-2 lg:gap-6 lg:pt-10 lg:pb-20">
        <div className="relative z-10 text-center">
          <div className="animate-rise" style={d(100)}>
            <Eyebrow>Luxury Fragrance House</Eyebrow>
          </div>
          <h1 className="mt-6 font-serif text-[clamp(42px,7.2vw,104px)] leading-[0.95] tracking-[-0.02em] uppercase">
            <span className="block animate-rise" style={d(150)}>
              Made to
            </span>
            <span className="block animate-rise" style={d(300)}>
              Stick in <em>your</em>
            </span>
            <em className="block animate-rise" style={d(450)}>
              memory!
            </em>
          </h1>
          <p className="mx-auto mt-6 max-w-[440px] text-[15px] leading-relaxed text-[#5a4636] md:text-base animate-rise" style={d(600)}>
            Discover refined fragrances made for unforgettable moments. Each scent is blended with delicate notes, timeless character, and a touch of quiet luxury.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 animate-rise md:mt-8" style={d(750)}>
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
            Small laptops (lg): pinned right at 72% height so it stays clear of the headline.
            xl and up: pinned to the section's right edge at full height. */}
        <div className="hero-feather relative mx-auto aspect-[866/914] w-full max-w-[340px] animate-settle sm:max-w-[420px] lg:absolute lg:top-1/2 lg:right-0 lg:mx-0 lg:h-[72%] lg:w-auto lg:max-w-none lg:-translate-y-1/2 xl:inset-y-0 xl:h-full xl:translate-y-0" style={d(200)}>
          <Image
            src="/images/hero-visual.webp"
            alt="An amber Ambrel bottle on a mossy branch with white blossoms, framed by a warm orange window"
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
