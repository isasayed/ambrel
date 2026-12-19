import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { stats } from "@/data/site"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/brand/heading"
import { Parallax } from "@/components/motion/parallax"
import { Reveal } from "@/components/motion/reveal"
import { StatCounter } from "@/components/motion/stat-counter"

export function About() {
  const [s1, s2, s3, s4] = stats
  return (
    <section id="about" className="relative overflow-hidden pt-36 pb-24 md:py-36">
      {/* Below md the cut-outs are small, sit in the top padding band, and stand still: parallax would drift them over the heading. */}
      <Parallax offset={70} className="pointer-events-none absolute top-3 -left-10 w-[130px] max-md:transform-none! md:top-6 md:-left-20 md:w-[300px] lg:-left-8 lg:w-[380px]">
        <Image src="/images/decor/driftwood.svg" alt="" width={520} height={420} className="h-auto w-full" />
      </Parallax>
      <Parallax offset={-50} className="pointer-events-none absolute top-2 right-6 w-[56px] max-md:transform-none! md:top-0 md:right-[3%] md:w-[150px] lg:right-[7%] lg:w-[200px]">
        <Image src="/images/decor/rock-bottle.svg" alt="" width={300} height={560} className="h-auto w-full" />
      </Parallax>

      <div className="container-site relative">
        <SectionHeading
          eyebrow="About us"
          line1="More than a perfume,"
          line2Italic="it is a personal signature"
          description="Ambrel creates fragrances that become part of your story. From soft morning notes to deep evening blends, every bottle is designed to feel elegant, intimate, and memorable."
        />
        <Reveal delay={0.2} className="mx-auto mt-4 max-w-[560px] text-center">
          <p className="text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Made with carefully selected ingredients, our perfumes balance modern luxury with timeless craftsmanship.
          </p>
          <Button asChild variant="arrow" className="mt-8">
            <Link href="/about/">
              Discover Our Story <ArrowRight />
            </Link>
          </Button>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
          <Reveal className="order-2 grid grid-cols-2 gap-8 lg:order-1 lg:translate-y-16 lg:grid-cols-1 lg:justify-items-end lg:gap-14">
            <StatCounter {...s1} />
            <StatCounter {...s2} />
          </Reveal>
          <Parallax offset={40} className="order-1 mx-auto w-[240px] md:w-[300px] lg:order-2 lg:w-[320px]">
            {/* Plain frame at the photo's own 2:3 ratio: the arch inside the photo already gives the bottle shape. */}
            <div className="relative aspect-[2/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-bottle.webp"
                alt="A tall Ambrel bottle on a stone slab with glowing amber resin and dried pampas grass, in a warm arch of light"
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
          </Parallax>
          <Reveal delay={0.15} className="order-3 grid grid-cols-2 gap-8 lg:-translate-y-8 lg:grid-cols-1 lg:justify-items-start lg:gap-14">
            <StatCounter {...s3} />
            <StatCounter {...s4} />
          </Reveal>
        </div>
      </div>

      <Parallax offset={30} className="pointer-events-none absolute -right-10 bottom-20 hidden w-[300px] -rotate-[18deg] md:block lg:w-[360px]">
        <Image src="/images/decor/amber-stone.svg" alt="" width={420} height={300} className="h-auto w-full" />
      </Parallax>
    </section>
  )
}
